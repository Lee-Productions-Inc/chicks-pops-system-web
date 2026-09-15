<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    private const VALID_STATUSES = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'];

    public function index(Request $request)
    {
        $query = Order::with(['user', 'items'])->latest();

        if ($request->filled('status') && $request->string('status') !== 'All') {
            $query->where('status', $request->string('status'));
        }

        return response()->json($query->paginate(20));
    }

    public function show(Order $order)
    {
        return response()->json($order->load('user', 'items', 'address', 'delivery'));
    }

    public function updateStatus(Request $request, Order $order)
    {
        $validated = $request->validate([
            'status' => ['required', 'in:'.implode(',', self::VALID_STATUSES)],
        ]);

        $order->update(['status' => $validated['status']]);

        // Keep the linked delivery row's status in step so the customer's
        // tracking page and the admin's Delivery tab never disagree.
        if ($order->delivery && in_array($validated['status'], ['Preparing', 'Out for Delivery', 'Delivered', 'Cancelled'], true)) {
            $order->delivery->update(['status' => $validated['status']]);
        }

        return response()->json($order->fresh(['items', 'delivery']));
    }
}
