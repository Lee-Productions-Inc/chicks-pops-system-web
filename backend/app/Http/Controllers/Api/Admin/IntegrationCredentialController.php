<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\IntegrationCredential;
use Illuminate\Http\Request;

class IntegrationCredentialController extends Controller
{
    /** Returns only which keys are set, never their values. */
    public function index()
    {
        return response()->json([
            'paymongoPublicKeySet' => IntegrationCredential::where('key', 'paymongo_public_key')->exists(),
            'paymongoSecretKeySet' => IntegrationCredential::where('key', 'paymongo_secret_key')->exists(),
        ]);
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'paymongoPublic' => ['nullable', 'string'],
            'paymongoSecret' => ['nullable', 'string'],
        ]);

        // The public key is genuinely public (safe to expose to the browser
        // bundle too — see frontend .env.example) but we still store it here
        // as the source of truth for the backend to use server-side.
        if (! empty($validated['paymongoPublic'])) {
            IntegrationCredential::updateOrCreate(['key' => 'paymongo_public_key'], ['value' => $validated['paymongoPublic']]);
        }

        // Only overwrite the secret if a new one was actually entered — an
        // empty field means "leave the existing secret alone", matching the
        // write-only UI in Settings → Security & API.
        if (! empty($validated['paymongoSecret'])) {
            IntegrationCredential::updateOrCreate(['key' => 'paymongo_secret_key'], ['value' => $validated['paymongoSecret']]);
        }

        return response()->json(['message' => 'Gateway keys saved.']);
    }
}
