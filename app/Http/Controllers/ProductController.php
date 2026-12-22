<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;
use RuntimeException;

class ProductController extends Controller
{
    private const MAX_STOCK_QTY = 4294967295;

    public function index(): Response
    {
        return Inertia::render('products/page', [
            'categories' => Category::query()
                ->orderBy('name')
                ->get(['id', 'name']),
            'products' => Product::query()
                ->with('category:id,name')
                ->latest()
                ->get([
                    'id',
                    'bar_code',
                    'category_id',
                    'image_path',
                    'name',
                    'price',
                    'stock_qty',
                    'is_active',
                    'created_at',
                ]),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'bar_code' => [
                'nullable',
                'string',
                'max:64',
                'unique:products,bar_code',
            ],
            'name' => ['required', 'string', 'max:255'],
            'price' => [
                'required',
                'numeric',
                'min:0',
                'max:99999999.99',
                'decimal:0,2',
            ],
            'stock_qty' => ['required', 'integer', 'min:0', 'max:'.self::MAX_STOCK_QTY],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'is_active' => ['required', 'boolean'],
        ]);

        $image = $validated['image'] ?? null;
        unset($validated['image']);

        if ($image instanceof UploadedFile) {
            $validated['image_path'] = $this->storeProductImage($image);
        }

        DB::transaction(function () use ($request, $validated): void {
            $product = Product::create($validated);
            $initialStock = (int) $product->stock_qty;

            if ($initialStock > 0) {
                $product->stockMovements()->create([
                    'user_id' => $request->user()?->getAuthIdentifier(),
                    'product_name' => $product->name,
                    'product_bar_code' => $product->bar_code,
                    'movement_type' => 'restock',
                    'quantity' => $initialStock,
                    'stock_before' => 0,
                    'stock_after' => $initialStock,
                    'reason' => 'Initial product stock',
                ]);
            }
        });

        return to_route('products.index')
            ->with('success', 'Product created successfully.');
    }

    public function update(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'category_id' => ['required', 'integer', 'exists:categories,id'],
            'bar_code' => [
                'nullable',
                'string',
                'max:64',
                Rule::unique('products', 'bar_code')->ignore($product->id),
            ],
            'name' => ['required', 'string', 'max:255'],
            'price' => [
                'required',
                'numeric',
                'min:0',
                'max:99999999.99',
                'decimal:0,2',
            ],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'is_active' => ['required', 'boolean'],
        ]);

        $image = $validated['image'] ?? null;
        unset($validated['image']);

        $oldImagePath = $product->image_path;

        if ($image instanceof UploadedFile) {
            $validated['image_path'] = $this->storeProductImage($image);
        }

        $product->update($validated);

        if ($image instanceof UploadedFile) {
            $this->deleteProductImage($oldImagePath);
        }

        return to_route('products.index')
            ->with('success', 'Product updated successfully.');
    }

    public function updateStock(Request $request, Product $product): RedirectResponse
    {
        $validated = $request->validate([
            'movement_type' => ['required', 'in:restock,adjustment'],
            'quantity' => ['required', 'integer', 'min:0', 'max:'.self::MAX_STOCK_QTY],
            'reason' => ['nullable', 'string', 'max:1000'],
        ]);

        $movementType = $validated['movement_type'];
        $quantity = (int) $validated['quantity'];

        DB::transaction(function () use ($request, $product, $movementType, $quantity, $validated): void {
            $lockedProduct = Product::query()
                ->lockForUpdate()
                ->findOrFail($product->id);
            $stockBefore = $lockedProduct->stock_qty;

            if ($movementType === 'restock') {
                if ($quantity < 1) {
                    throw ValidationException::withMessages([
                        'quantity' => 'Restock quantity must be greater than zero.',
                    ]);
                }

                if ($quantity > self::MAX_STOCK_QTY - $stockBefore) {
                    throw ValidationException::withMessages([
                        'quantity' => 'The resulting stock cannot exceed 4,294,967,295.',
                    ]);
                }

                $stockAfter = $stockBefore + $quantity;
            } else {
                $stockAfter = $quantity;

                if ($stockAfter === $stockBefore) {
                    throw ValidationException::withMessages([
                        'quantity' => 'The adjusted stock must differ from the current stock.',
                    ]);
                }
            }

            $lockedProduct->update(['stock_qty' => $stockAfter]);
            $lockedProduct->stockMovements()->create([
                'user_id' => $request->user()?->getAuthIdentifier(),
                'product_name' => $lockedProduct->name,
                'product_bar_code' => $lockedProduct->bar_code,
                'movement_type' => $movementType,
                'quantity' => abs($stockAfter - $stockBefore),
                'stock_before' => $stockBefore,
                'stock_after' => $stockAfter,
                'reason' => $validated['reason'] ?? null,
            ]);
        });

        $successMessage = $movementType === 'restock'
            ? 'Product restocked successfully.'
            : 'Product stock adjusted successfully.';

        return to_route('products.index')
            ->with('success', $successMessage);
    }

    public function destroy(Product $product): RedirectResponse
    {
        $imagePath = $product->image_path;
        $product->delete();
        $this->deleteProductImage($imagePath);

        return to_route('products.index')
            ->with('success', 'Product deleted successfully.');
    }

    private function storeProductImage(UploadedFile $image): string
    {
        $imagePath = $image->store('products', 'public');

        if ($imagePath === false) {
            throw new RuntimeException('Unable to store the uploaded product image.');
        }

        return $imagePath;
    }

    private function deleteProductImage(?string $imagePath): void
    {
        if ($imagePath === null) {
            return;
        }

        $disk = Storage::disk('public');

        if (! $disk->delete($imagePath) && $disk->exists($imagePath)) {
            Log::warning('Unable to delete product image.', ['path' => $imagePath]);
        }
    }
}
