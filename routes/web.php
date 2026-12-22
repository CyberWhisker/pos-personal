<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PosController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\StockMovementController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;

Route::inertia('/', 'welcome')->name('home');

Route::middleware(['auth', 'verified', 'approved'])->group(function () {
    Route::get('dashboard', DashboardController::class)->name('dashboard');
    Route::get('pos', [PosController::class, 'index'])->name('pos');
    Route::post('pos/sales', [PosController::class, 'store'])->name('pos.sales.store');

    Route::resource('users', UserController::class)
        ->except(['create', 'edit', 'show']);

    Route::patch('users/{user}/status', [UserController::class, 'updateStatus'])
        ->name('users.status.update');

    Route::resource('categories', CategoryController::class)
        ->except(['create', 'edit', 'show']);

    Route::post('products/{product}/stock', [ProductController::class, 'updateStock'])
        ->name('products.stock.update');

    Route::get('stock-movements', [StockMovementController::class, 'index'])
        ->name('stock-movements.index');

    Route::resource('products', ProductController::class)
        ->except(['create', 'edit', 'show']);
});

require __DIR__.'/settings.php';
