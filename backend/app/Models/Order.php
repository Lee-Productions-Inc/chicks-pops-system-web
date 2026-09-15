<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Order extends Model
{
    protected $fillable = [
        'order_number',
        'user_id',
        'address_id',
        'payment_method',
        'status', // Pending | Preparing | Out for Delivery | Delivered | Cancelled
        'subtotal',
        'delivery_fee',
        'total',
        'delivery_notes',
    ];

    protected function casts(): array
    {
        return [
            'subtotal' => 'decimal:2',
            'delivery_fee' => 'decimal:2',
            'total' => 'decimal:2',
        ];
    }

    protected static function booted()
    {
        static::creating(function (Order $order) {
            $order->status ??= 'Pending';
        });

        // Generated AFTER insert, from the row's own auto-increment id —
        // NOT from a pre-insert count(), which would race under concurrent
        // checkouts and could hand two customers the same order number.
        static::created(function (Order $order) {
            if (! $order->order_number) {
                $order->order_number = 'CP'.$order->created_at->format('Ym').'-'.Str::padLeft((string) $order->id, 3, '0');
                $order->saveQuietly();
            }
        });
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Lets `{order}` in routes resolve by order_number (e.g. "CP202609-028")
     * instead of the raw numeric primary key — that's the identifier the
     * frontend displays and links with everywhere.
     */
    public function getRouteKeyName(): string
    {
        return 'order_number';
    }

    public function resolveRouteBinding($value, $field = null)
    {
        return $this->where('order_number', ltrim((string) $value, '#'))->firstOrFail();
    }

    public function address()
    {
        return $this->belongsTo(Address::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function delivery()
    {
        return $this->hasOne(Delivery::class);
    }
}
