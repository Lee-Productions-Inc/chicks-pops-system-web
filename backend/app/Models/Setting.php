<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $fillable = ['key', 'value', 'section'];

    protected function casts(): array
    {
        return ['value' => 'array']; // stored as JSON, e.g. {"businessName": "Chick's Pops", ...}
    }
}
