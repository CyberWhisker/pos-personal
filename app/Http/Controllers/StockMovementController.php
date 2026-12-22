<?php

namespace App\Http\Controllers;

use App\Models\StockMovement;
use Inertia\Inertia;
use Inertia\Response;

class StockMovementController extends Controller
{
    public function index(): Response
    {
        $movements = StockMovement::query()
            ->with('user:id,name')
            ->orderByDesc('created_at')
            ->orderByDesc('id')
            ->get()
            ->map(fn (StockMovement $movement): array => [
                'id' => $movement->id,
                'productName' => $movement->product_name,
                'productBarcode' => $movement->product_bar_code,
                'movementType' => $movement->movement_type,
                'stockBefore' => $movement->stock_before,
                'stockAfter' => $movement->stock_after,
                'reason' => $movement->reason,
                'userName' => $movement->user?->name ?? 'System',
                'createdAt' => $movement->created_at?->toIso8601String(),
            ]);

        return Inertia::render('stock-movements/page', [
            'movements' => $movements,
        ]);
    }
}
