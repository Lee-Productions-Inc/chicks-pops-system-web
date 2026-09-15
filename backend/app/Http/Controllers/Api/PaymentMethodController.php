<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\PaymentMethod;
use Illuminate\Http\Request;

class PaymentMethodController extends Controller
{
    public function index(Request $request)
    {
        return response()->json($request->user()->paymentMethods()->get());
    }

    public function store(Request $request)
    {
        // 🔒 gatewayReference must come from your payment gateway's client-side
        // SDK (e.g. PayMongo.js tokenizing a card/GCash link in the browser).
        // This endpoint deliberately has no field for a raw card or account
        // number — never add one. See docs/SETUP_AND_SECURITY.md → "Payments".
        $validated = $request->validate([
            'type' => ['required', 'in:GCash,Card'],
            'label' => ['required', 'string', 'max:50'],
            'maskedNumber' => ['required', 'string', 'max:30'],
            'gatewayReference' => ['required', 'string', 'max:255'],
        ]);

        $isFirst = $request->user()->paymentMethods()->count() === 0;

        $method = $request->user()->paymentMethods()->create([
            'type' => $validated['type'],
            'label' => $validated['label'],
            'masked_number' => $validated['maskedNumber'],
            'gateway_reference' => $validated['gatewayReference'],
            'is_default' => $isFirst,
        ]);

        return response()->json($method, 201);
    }

    public function destroy(Request $request, PaymentMethod $paymentMethod)
    {
        abort_unless($paymentMethod->user_id === $request->user()->id, 403);

        $paymentMethod->delete();

        return response()->json(['message' => 'Payment method removed.']);
    }
}
