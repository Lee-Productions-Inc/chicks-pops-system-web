<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class InventoryItem extends Model
{
    protected $fillable = ['name', 'category', 'stock', 'unit', 'status'];

    protected function casts(): array
    {
        return [
            'stock' => 'decimal:2',
        ];
    }

    protected static function booted()
    {
        static::saving(function (InventoryItem $item) {
            $item->status = match (true) {
                $item->stock <= 0 => 'No stock',
                $item->stock <= 15 => 'Low stock',
                default => 'In stock',
            };
        });
    }
}
