<?php

namespace App\Http\Controllers;

use App\Models\Product;
use App\Models\Sale;
use App\Models\SaleItem;
use Illuminate\Database\Eloquent\Builder;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    private const LOW_STOCK_THRESHOLD = 5;

    public function __invoke(): Response
    {
        $today = now()->startOfDay();
        $todayStart = $today->copy();
        $todayEnd = $today->copy()->endOfDay();

        $todaySales = Sale::query()
            ->whereBetween('created_at', [$todayStart, $todayEnd]);
        $salesToday = (float) (clone $todaySales)->sum('total');
        $ordersToday = (clone $todaySales)->count();

        $unitsSoldToday = SaleItem::query()
            ->whereHas('sale', fn (Builder $query) => $query->whereBetween('created_at', [$todayStart, $todayEnd]))
            ->sum('quantity');

        $weekStart = $today->copy()->subDays(6);
        $salesByDate = Sale::query()
            ->whereBetween('created_at', [$weekStart, $todayEnd])
            ->selectRaw('DATE(created_at) as sales_date, SUM(total) as revenue')
            ->groupByRaw('DATE(created_at)')
            ->get()
            ->keyBy('sales_date');

        $salesTrend = collect(range(6, 0))
            ->map(function (int $daysAgo) use ($today, $salesByDate): array {
                $date = $today->copy()->subDays($daysAgo);
                $sales = $salesByDate->get($date->toDateString());

                return [
                    'date' => $date->toDateString(),
                    'label' => $date->format('D'),
                    'revenue' => (float) ($sales?->revenue ?? 0),
                ];
            })
            ->values();

        $topProducts = SaleItem::query()
            ->join('sales', 'sales.id', '=', 'sale_items.sale_id')
            ->whereBetween('sales.created_at', [$today->copy()->subDays(29), $todayEnd])
            ->selectRaw('sale_items.product_name as name, SUM(sale_items.quantity) as units_sold')
            ->groupBy('sale_items.product_name')
            ->orderByDesc('units_sold')
            ->limit(5)
            ->get()
            ->map(fn (object $product): array => [
                'name' => $product->name,
                'unitsSold' => (int) $product->units_sold,
            ])
            ->values();

        $lowStockQuery = Product::query()
            ->where('is_active', true)
            ->where('stock_qty', '<=', self::LOW_STOCK_THRESHOLD);

        $lowStockProducts = (clone $lowStockQuery)
            ->orderBy('stock_qty')
            ->orderBy('name')
            ->limit(8)
            ->get(['id', 'name', 'stock_qty'])
            ->map(fn (Product $product): array => [
                'id' => $product->id,
                'name' => $product->name,
                'stockQty' => $product->stock_qty,
            ]);

        $recentSales = Sale::query()
            ->with('cashier:id,name')
            ->latest()
            ->limit(8)
            ->get(['id', 'order_number', 'user_id', 'total', 'created_at'])
            ->map(fn (Sale $sale): array => [
                'id' => $sale->id,
                'orderNumber' => $sale->order_number,
                'cashier' => $sale->cashier?->name ?? 'Unknown',
                'total' => (float) $sale->total,
                'createdAt' => $sale->created_at?->toIso8601String(),
            ]);

        return Inertia::render('dashboard/page', [
            'stats' => [
                'salesToday' => $salesToday,
                'ordersToday' => $ordersToday,
                'averageOrderValue' => $ordersToday > 0 ? $salesToday / $ordersToday : 0,
                'unitsSoldToday' => (int) $unitsSoldToday,
                'lowStockCount' => (clone $lowStockQuery)->count(),
                'outOfStockCount' => Product::query()
                    ->where('is_active', true)
                    ->where('stock_qty', 0)
                    ->count(),
            ],
            'salesTrend' => $salesTrend,
            'topProducts' => $topProducts,
            'lowStockProducts' => $lowStockProducts,
            'recentSales' => $recentSales,
        ]);
    }
}
