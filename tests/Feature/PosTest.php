<?php

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('authenticated cashiers see active products in the POS catalog', function () {
    $cashier = User::factory()->create();
    $category = Category::create([
        'name' => 'Coffee',
        'is_active' => true,
    ]);
    $product = Product::create([
        'bar_code' => 'COF-01',
        'category_id' => $category->id,
        'name' => 'Latte',
        'price' => '145.00',
        'stock_qty' => 5,
        'is_active' => true,
    ]);
    Product::create([
        'bar_code' => 'COF-02',
        'category_id' => $category->id,
        'name' => 'Inactive coffee',
        'price' => '110.00',
        'stock_qty' => 8,
        'is_active' => false,
    ]);

    $response = $this->actingAs($cashier)->get(route('pos'));

    $response->assertOk()
        ->assertInertia(fn (Assert $page) => $page
            ->component('pos/page')
            ->has('products', 1)
            ->where('products.0.id', $product->id)
            ->where('products.0.sku', 'COF-01')
            ->where('products.0.category', 'Coffee')
            ->where('products.0.stock', 5)
            ->where('taxRate', 0.12)
        );
});

test('cashiers can complete a cash sale and inventory is reduced', function () {
    $cashier = User::factory()->create();
    $product = Product::create([
        'bar_code' => 'COF-01',
        'name' => 'Latte',
        'price' => '10.00',
        'stock_qty' => 5,
        'is_active' => true,
    ]);

    $response = $this->actingAs($cashier)->post(route('pos.sales.store'), [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
        'payment_method' => 'cash',
        'amount_tendered' => '30.00',
    ]);

    $response->assertRedirect(route('pos'))
        ->assertSessionHas('data');
    expect(session('data'))->toMatchArray([
        'total' => 22.4,
        'change' => 7.6,
        'method' => 'cash',
    ]);
    $this->assertDatabaseHas('sales', [
        'user_id' => $cashier->id,
        'subtotal' => '20.00',
        'tax_amount' => '2.40',
        'total' => '22.40',
        'amount_tendered' => '30.00',
        'change_due' => '7.60',
        'payment_method' => 'cash',
    ]);
    $this->assertDatabaseHas('sale_items', [
        'product_id' => $product->id,
        'product_name' => 'Latte',
        'quantity' => 2,
        'unit_price' => '10.00',
        'line_total' => '20.00',
    ]);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_qty' => 3,
    ]);
});

test('cashiers can complete an e-wallet sale without a cash amount', function () {
    $cashier = User::factory()->create();
    $product = Product::create([
        'bar_code' => 'TEA-01',
        'name' => 'Matcha',
        'price' => '100.00',
        'stock_qty' => 4,
        'is_active' => true,
    ]);

    $response = $this->actingAs($cashier)->post(route('pos.sales.store'), [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 1],
        ],
        'payment_method' => 'ewallet',
        'amount_tendered' => null,
    ]);

    $response->assertRedirect(route('pos'));
    $this->assertDatabaseHas('sales', [
        'user_id' => $cashier->id,
        'payment_method' => 'ewallet',
        'amount_tendered' => null,
        'change_due' => '0.00',
    ]);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_qty' => 3,
    ]);
});

test('cashiers cannot complete a cash sale with insufficient payment', function () {
    $cashier = User::factory()->create();
    $product = Product::create([
        'bar_code' => 'COF-01',
        'name' => 'Latte',
        'price' => '10.00',
        'stock_qty' => 5,
        'is_active' => true,
    ]);

    $response = $this->actingAs($cashier)->post(route('pos.sales.store'), [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
        'payment_method' => 'cash',
        'amount_tendered' => '22.39',
    ]);

    $response->assertSessionHasErrors('amount_tendered');
    $this->assertDatabaseCount('sales', 0);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_qty' => 5,
    ]);
});

test('cashiers cannot sell more items than are in stock', function () {
    $cashier = User::factory()->create();
    $product = Product::create([
        'bar_code' => 'COF-01',
        'name' => 'Latte',
        'price' => '10.00',
        'stock_qty' => 1,
        'is_active' => true,
    ]);

    $response = $this->actingAs($cashier)->post(route('pos.sales.store'), [
        'items' => [
            ['product_id' => $product->id, 'quantity' => 2],
        ],
        'payment_method' => 'cash',
        'amount_tendered' => '30.00',
    ]);

    $response->assertSessionHasErrors('items.0.quantity');
    $this->assertDatabaseCount('sales', 0);
    $this->assertDatabaseHas('products', [
        'id' => $product->id,
        'stock_qty' => 1,
    ]);
});

test('guests cannot visit the POS page', function () {
    $response = $this->get(route('pos'));

    $response->assertRedirect(route('login'));
});
