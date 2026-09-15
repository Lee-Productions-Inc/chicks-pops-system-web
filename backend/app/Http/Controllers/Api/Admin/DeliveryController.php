<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Delivery;
use App\Models\Order;
use Illuminate\Http\Request;

class DeliveryController extends Controller
{
    /**
     * Returns a flat shape matching what the admin Delivery page renders
     * directly: { orderId, customer, address, status } — NOT nested
     * order/user objects — so a connected backend needs no frontend changes.
     */
    public function index(Request $request)
    {
        $query = Delivery::with(['order.user', 'order.address']);

        if ($request->filled('status') && $request->string('status') !== 'All') {
            $query->where('status', $request->string('status'));
        }

        return response()->json(
            $query->latest()->get()->map(fn (Delivery $delivery) => [
                'orderId' => '#'.$delivery->order->order_number,
                'customer' => $delivery->order->user->name ?? 'Guest',
                'address' => $delivery->order->address
                    ? "{$delivery->order->address->line}, {$delivery->order->address->area}"
                    : 'No address on file',
                'status' => $delivery->status,
            ])
        );
    }

    /**
     * Keyed by the order's human-readable number (e.g. "CP202609-028",
     * '#' optional) since that's what the admin UI displays and clicks on —
     * not the delivery row's own internal id.
     */
    public function updateStatus(Request $request, string $orderNumber)
    {
        $validated = $request->validate([
            'status' => ['required', 'in:Preparing,Out for Delivery,Delivered,Cancelled'],
        ]);

        $order = Order::where('order_number', ltrim($orderNumber, '#'))->firstOrFail();
        $delivery = $order->delivery ?? Delivery::create(['order_id' => $order->id, 'status' => 'Preparing']);

        $delivery->update(['status' => $validated['status']]);
        $order->update(['status' => $validated['status']]);

        return response()->json(['orderId' => '#'.$order->order_number, 'status' => $delivery->status]);
    }
}
