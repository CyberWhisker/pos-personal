<?php

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        foreach ([
            'Beverages',
            'Food',
            'Snacks',
            'Personal Care',
            'Household',
            'Other',
        ] as $categoryName) {
            Category::query()->firstOrCreate(
                ['name' => $categoryName],
                ['is_active' => true],
            );
        }
    }
}
