<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Delivery;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    private const DELIVERY_FEE = 30;

    public function index(Request $request)
    {
        return response()->json(
            $request->user()->orders()->with('items')->latest()->paginate(20)
        );
    }

    public function show(Request $request, Order $order)
    {
        abort_unless($order->user_id === $request->user()->id, 403);

        return response()->json($order->load('items', 'delivery', 'address'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'items' => ['required', 'array', 'min:1'],
            'items.*.productId' => ['required', 'string'],
            'items.*.sauce' => ['nullable', 'string'],
            'items.*.extras' => ['array'],
            'items.*.extras.*.name' => ['required_with:items.*.extras', 'string'],
            'items.*.extras.*.price' => ['required_with:items.*.extras', 'numeric', 'min:0'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:50'],
            'addressId' => ['required', 'integer', 'exists:addresses,id'],
            'paymentMethod' => ['required', 'in:cod,gcash,card'],
        ]);

        $address = $request->user()->addresses()->findOrFail($validated['addressId']);

        $order = DB::transaction(function () use ($validated, $request, $address) {
            $subtotal = 0;
            $lineItems = [];

            foreach ($validated['items'] as $item) {
                // 🔒 Price comes from the database, never from the request —
                // a client could otherwise submit any price it likes.
                $product = Product::find($item['productId']);
                $unitPrice = $product->price ?? 0;
                $extras = collect($item['extras'] ?? [])->map(fn ($e) => ['name' => $e['name'], 'price' => (float) $e['price']]);
                $extrasTotal = $extras->sum('price');
                $lineTotal = ($unitPrice + $extrasTotal) * $item['quantity'];
                $subtotal += $lineTotal;

                $lineItems[] = [
                    'product_id' => $product?->id,
                    'product_name' => $product?->name ?? $item['productId'],
                    'sauce' => $item['sauce'] ?? null,
                    'extras' => $extras->values()->all(),
                    'unit_price' => $unitPrice,
                    'quantity' => $item['quantity'],
                    'line_total' => $lineTotal,
                ];
            }

            $order = Order::create([
                'user_id' => $request->user()->id,
                'address_id' => $address->id,
                'payment_method' => $validated['paymentMethod'],
                'status' => 'Pending',
                'subtotal' => $subtotal,
                'delivery_fee' => self::DELIVERY_FEE,
                'total' => $subtotal + self::DELIVERY_FEE,
            ]);

            foreach ($lineItems as $line) {
                $order->items()->create($line);
            }

            Delivery::create([
                'order_id' => $order->id,
                'status' => 'Preparing',
                'estimated_minutes' => 30,
            ]);

            return $order;
        });

        return response()->json($order->load('items'), 201);
    }

    public function reorder(Request $request, Order $order)
    {
        abort_unless($order->user_id === $request->user()->id, 403);

        // Re-adds the same line items as a fresh Pending order at CURRENT
        // prices (not the historical price), since menu prices may have
        // changed since the original order.
        $items = $order->items->map(fn ($item) => [
            'productId' => (string) $item->product_id,
            'sauce' => $item->sauce,
            'extras' => $item->extras,
            'quantity' => $item->quantity,
        ])->all();

        return $this->store($request->merge([
            'items' => $items,
            'addressId' => $order->address_id,
            'paymentMethod' => $order->payment_method,
        ]));
    }
}
