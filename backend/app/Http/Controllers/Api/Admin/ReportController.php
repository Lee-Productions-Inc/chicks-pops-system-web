<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReportController extends Controller
{
    private const COMPLETED_STATUSES = ['Preparing', 'Out for Delivery', 'Delivered'];

    /** Sales tab: daily totals + payment-method split, driven by real orders. */
    public function sales(Request $request)
    {
        $daily = Order::whereIn('status', self::COMPLETED_STATUSES)
            ->selectRaw('DATE(created_at) as date, COUNT(*) as orders, SUM(total) as amount')
            ->groupBy('date')
            ->orderByDesc('date')
            ->limit(30)
            ->get();

        $paymentSplit = Order::whereIn('status', self::COMPLETED_STATUSES)
            ->select('payment_method', DB::raw('COUNT(*) as count'))
            ->groupBy('payment_method')
            ->pluck('count', 'payment_method');

        return response()->json(['daily' => $daily, 'paymentSplit' => $paymentSplit]);
    }

    /** Reports tab: summary + weekly totals for the bar chart. */
    public function salesReport(Request $request)
    {
        $orders = Order::whereIn('status', self::COMPLETED_STATUSES);

        $totalSales = (clone $orders)->sum('total');
        $totalOrders = (clone $orders)->count();

        return response()->json([
            'totalSales' => (float) $totalSales,
            'totalOrders' => $totalOrders,
            'avgOrderValue' => $totalOrders > 0 ? round($totalSales / $totalOrders, 2) : 0,
            'weekly' => Order::whereIn('status', self::COMPLETED_STATUSES)
                ->where('created_at', '>=', now()->subDays(7))
                ->selectRaw('DATE(created_at) as day, SUM(total) as amount')
                ->groupBy('day')
                ->orderBy('day')
                ->get(),
        ]);
    }

    /** Reports tab: best sellers, counted from order_items so it reflects what was actually sold. */
    public function bestSellers()
    {
        $results = OrderItem::query()
            ->join('orders', 'orders.id', '=', 'order_items.order_id')
            ->whereIn('orders.status', self::COMPLETED_STATUSES)
            ->select('order_items.product_name as name', DB::raw('SUM(order_items.quantity) as sold'))
            ->groupBy('order_items.product_name')
            ->orderByDesc('sold')
            ->limit(10)
            ->get();

        return response()->json($results);
    }
}
