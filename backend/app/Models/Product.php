<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'category_id',
        'name',
        'description',
        'flavor',
        'price',
        'stock',
        'status', // In-Stock | Low-Stock | No-Stock — kept in sync in the model boot() below
        'image_path',
    ];

    protected function casts(): array
    {
        return [
            'price' => 'decimal:2',
        ];
    }

    protected static function booted()
    {
        static::saving(function (Product $product) {
            $product->status = match (true) {
                $product->stock <= 0 => 'No-Stock',
                $product->stock <= 20 => 'Low-Stock',
                default => 'In-Stock',
            };
        });
    }

    public function category()
    {
        return $this->belongsTo(ProductCategory::class, 'category_id');
    }
}
