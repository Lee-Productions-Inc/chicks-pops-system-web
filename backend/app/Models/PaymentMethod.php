<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * SECURITY NOTE: this table intentionally has no column for a full card
 * number, CVV, or GCash account number. We only store what's needed to
 * *display* the method (masked_number) and a reference token issued by the
 * payment gateway (gateway_reference, e.g. a PayMongo payment_method id)
 * that lets us charge it later without ever holding the real credentials
 * ourselves. Handling raw card data yourself brings your whole system into
 * PCI-DSS scope — avoid it. See docs/SETUP_AND_SECURITY.md → "Payments".
 */
class PaymentMethod extends Model
{
    protected $fillable = ['user_id', 'type', 'label', 'masked_number', 'gateway_reference', 'is_default'];

    protected function casts(): array
    {
        return ['is_default' => 'boolean'];
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
