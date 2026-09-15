<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Delivery extends Model
{
    protected $fillable = [
        'order_id',
        'rider_name',
        'rider_phone',
        'status', // Preparing | Out for Delivery | Delivered | Cancelled — mirrors the parent Order's status
        'estimated_minutes',
    ];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }
}
