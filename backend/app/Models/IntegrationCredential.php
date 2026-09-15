<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

/**
 * Holds secret values entered through Settings → Security & API (e.g. the
 * PayMongo secret key), kept separate from the plain `settings` table on
 * purpose. `value` uses Eloquent's 'encrypted' cast, so it's encrypted at
 * rest using APP_KEY automatically — see IntegrationCredentialController,
 * which never serializes `value` back in an API response after saving.
 */
class IntegrationCredential extends Model
{
    protected $fillable = ['key', 'value'];

    protected $hidden = ['value'];

    protected function casts(): array
    {
        return ['value' => 'encrypted'];
    }
}
