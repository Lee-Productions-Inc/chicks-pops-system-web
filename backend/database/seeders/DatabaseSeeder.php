<?php

namespace Database\Seeders;

use App\Models\Admin;
use App\Models\Address;
use App\Models\InventoryItem;
use App\Models\Product;
use App\Models\ProductCategory;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // ── Admin account ────────────────────────────────────────────
        // 🔧 CHANGE THIS PASSWORD before your first deploy, or better,
        // delete this seeded admin and create a fresh one via tinker/artisan.
        Admin::create([
            'name' => 'Admin Administrator',
            'email' => 'admin@chickspops.com',
            'password' => Hash::make('ChangeMe!123'),
            'role' => 'Owner',
        ]);

        // ── Categories ────────────────────────────────────────────────
        $categories = collect(['Chicken Pops', 'Sides', 'Drinks', 'Desserts'])
            ->mapWithKeys(fn ($name, $i) => [$name => ProductCategory::create(['name' => $name, 'sort_order' => $i])->id]);

        // ── Products ──────────────────────────────────────────────────
        $products = [
            ['name' => 'Garlic Mayo Chick Pops', 'category' => 'Chicken Pops', 'flavor' => 'Garlic & Herb', 'price' => 85, 'stock' => 120],
            ['name' => 'Teriyaki Chick Pops', 'category' => 'Chicken Pops', 'flavor' => 'Garlic & Herb', 'price' => 85, 'stock' => 98],
            ['name' => 'Cheese Chick Pops', 'category' => 'Chicken Pops', 'flavor' => 'Cheesy Pop', 'price' => 85, 'stock' => 78],
            ['name' => 'Buffalo Chick Pops', 'category' => 'Chicken Pops', 'flavor' => 'Spicy Pop', 'price' => 85, 'stock' => 67],
            ['name' => 'Classic Chicken Pops', 'category' => 'Chicken Pops', 'flavor' => 'Garlic & Herb', 'price' => 80, 'stock' => 150],
            ['name' => 'Spicy Chicken Pops', 'category' => 'Chicken Pops', 'flavor' => 'Spicy Pop', 'price' => 85, 'stock' => 57],
            ['name' => 'Fries', 'category' => 'Sides', 'flavor' => null, 'price' => 30, 'stock' => 200],
            ['name' => 'Coleslaw', 'category' => 'Sides', 'flavor' => null, 'price' => 35, 'stock' => 90],
            ['name' => 'Soft Drink', 'category' => 'Drinks', 'flavor' => null, 'price' => 15, 'stock' => 300],
            ['name' => 'Iced Tea', 'category' => 'Drinks', 'flavor' => null, 'price' => 20, 'stock' => 150],
            ['name' => 'Fried Lemon Cubes', 'category' => 'Desserts', 'flavor' => null, 'price' => 60, 'stock' => 40],
        ];

        foreach ($products as $p) {
            Product::create([
                'category_id' => $categories[$p['category']],
                'name' => $p['name'],
                'flavor' => $p['flavor'],
                'price' => $p['price'],
                'stock' => $p['stock'],
                'description' => 'Hand-breaded, marinated 24 hours, fried to a perfect golden snap.',
            ]);
        }

        // ── Inventory (raw ingredients, separate from finished products) ─
        InventoryItem::create(['name' => 'Rice', 'category' => 'Staple Food', 'stock' => 50, 'unit' => 'kg']);
        InventoryItem::create(['name' => 'Chicken', 'category' => 'Meat', 'stock' => 12, 'unit' => 'kg']);
        InventoryItem::create(['name' => 'Pork', 'category' => 'Meat', 'stock' => 8, 'unit' => 'kg']);
        InventoryItem::create(['name' => 'Vegetables', 'category' => 'Vegetables', 'stock' => 0, 'unit' => 'kg']);

        // ── One demo customer, so you can log into the storefront right away ─
        // 🔧 Demo account — remove before going live.
        $customer = User::create([
            'name' => 'Sarah Anderson',
            'email' => 'sarah.anderson@example.com',
            'phone' => '+63 917 123 4567',
            'password' => Hash::make('Password123!'),
        ]);

        Address::create([
            'user_id' => $customer->id,
            'label' => 'Home',
            'line' => '245 Crispy Lane, Apartment 4B',
            'area' => 'Golden Batter Heights, CP 12345',
            'is_default' => true,
        ]);
    }
}
