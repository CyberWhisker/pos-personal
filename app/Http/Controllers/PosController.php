<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Sale;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class PosController extends Controller
{
    private const TAX_RATE = 0.12;

    public function index(): Response
    {
        return Inertia::render('pos/page', [
            'products' => Product::query()
                ->with('category:id,name')
                ->where('is_active', true)
                ->orderBy('name')
                ->get([
                    'id',
                    'bar_code',
                    'category_id',
                    'image_path',
                    'name',
                    'price',
                    'stock_qty',
                ])
                ->map(fn (Product $product): array => [
                    'id' => $product->id,
                    'sku' => $product->bar_code ?? (string) $product->id,
                    'name' => $product->name,
                    'category' => $product->category?->name ?? 'Uncategorized',
                    'price' => (float) $product->price,
                    'stock' => $product->stock_qty,
                    'image_url' => $product->image_url,
                ]),
            'taxRate' => self::TAX_RATE,
            'currency' => '₱',
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*' => ['required', 'array:product_id,quantity'],
            'items.*.product_id' => [
                'required',
                'integer',
                'distinct',
                'exists:products,id',
            ],
            'items.*.quantity' => [
                'required',
                'integer',
                'min:1',
                'max:4294967295',
            ],
            'payment_method' => ['required', 'in:cash,ewallet'],
            'amount_tendered' => [
                'required_if:payment_method,cash',
                'nullable',
                'numeric',
                'min:0',
                'max:99999999.99',
                'decimal:0,2',
            ],
        ]);

        $receipt = DB::transaction(function () use ($request, $validated): array {
            $products = Product::query()
                ->whereKey(array_column($validated['items'], 'product_id'))
                ->where('is_active', true)
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $lineItems = [];
            $subtotal = 0.0;

            foreach ($validated['items'] as $index => $item) {
                $product = $products->get((int) $item['product_id']);

                if ($product === null) {
                    throw ValidationException::withMessages([
                        "items.{$index}.product_id" => 'This product is no longer available.',
                    ]);
                }

                $quantity = (int) $item['quantity'];

                if ($quantity > $product->stock_qty) {
                    throw ValidationException::withMessages([
                        "items.{$index}.quantity" => "There is not enough stock for {$product->name}.",
                    ]);
                }

                $unitPrice = (float) $product->price;
                $lineTotal = round($unitPrice * $quantity, 2);
                $subtotal = round($subtotal + $lineTotal, 2);

                $lineItems[] = [
                    'product_id' => $product->id,
                    'product_name' => $product->name,
                    'product_bar_code' => $product->bar_code,
                    'quantity' => $quantity,
                    'unit_price' => $product->price,
                    'line_total' => $lineTotal,
                ];
            }

            $taxAmount = round($subtotal * self::TAX_RATE, 2);
            $total = round($subtotal + $taxAmount, 2);
            $amountTendered = $validated['payment_method'] === 'cash'
                ? (float) $validated['amount_tendered']
                : null;

            if ($amountTendered !== null && round($amountTendered, 2) < $total) {
                throw ValidationException::withMessages([
                    'amount_tendered' => 'The amount tendered must cover the total due.',
                ]);
            }

            $sale = Sale::create([
                'order_number' => 'ORD-'.Str::upper((string) Str::ulid()),
                'user_id' => $request->user()?->getAuthIdentifier(),
                'subtotal' => $subtotal,
                'tax_rate' => self::TAX_RATE,
                'tax_amount' => $taxAmount,
                'total' => $total,
                'payment_method' => $validated['payment_method'],
                'amount_tendered' => $amountTendered,
                'change_due' => $amountTendered === null
                    ? 0
                    : round($amountTendered - $total, 2),
            ]);

            foreach ($lineItems as $lineItem) {
                $sale->items()->create($lineItem);
                $product = $products->get($lineItem['product_id']);
                $stockBefore = $product->stock_qty;
                $stockAfter = $stockBefore - $lineItem['quantity'];

                $product->decrement('stock_qty', $lineItem['quantity']);
                $product->stockMovements()->create([
                    'user_id' => $request->user()?->getAuthIdentifier(),
                    'product_name' => $product->name,
                    'product_bar_code' => $product->bar_code,
                    'movement_type' => 'sale',
                    'quantity' => $lineItem['quantity'],
                    'stock_before' => $stockBefore,
                    'stock_after' => $stockAfter,
                    'reason' => "Sale {$sale->order_number}",
                ]);
            }

            return [
                'orderNo' => $sale->order_number,
                'total' => (float) $sale->total,
                'change' => (float) $sale->change_due,
                'method' => $sale->payment_method,
            ];
        });

        return to_route('pos')->with('data', $receipt);
    }
}
