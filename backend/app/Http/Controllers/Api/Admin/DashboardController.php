<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Carbon;

class DashboardController extends Controller
{
    public function summary()
    {
        $today = Carbon::today();
        $yesterday = Carbon::yesterday();

        $paidStatuses = ['Preparing', 'Out for Delivery', 'Delivered'];

        $todaysOrders = Order::whereDate('created_at', $today)->whereIn('status', $paidStatuses);
        $yesterdaysOrders = Order::whereDate('created_at', $yesterday)->whereIn('status', $paidStatuses);

        $todaySales = (clone $todaysOrders)->sum('total');
        $yesterdaySales = (clone $yesterdaysOrders)->sum('total');

        $todayCount = (clone $todaysOrders)->count();
        $yesterdayCount = (clone $yesterdaysOrders)->count();

        $todayCustomers = (clone $todaysOrders)->distinct('user_id')->count('user_id');
        $yesterdayCustomers = (clone $yesterdaysOrders)->distinct('user_id')->count('user_id');

        $todayAvg = $todayCount > 0 ? round($todaySales / $todayCount, 2) : 0;
        $yesterdayAvg = $yesterdayCount > 0 ? round($yesterdaySales / $yesterdayCount, 2) : 0;

        return response()->json([
            'totalSales' => (float) $todaySales,
            'totalSalesChange' => self::percentChange($yesterdaySales, $todaySales),
            'totalOrders' => $todayCount,
            'totalOrdersChange' => self::percentChange($yesterdayCount, $todayCount),
            'totalCustomers' => $todayCustomers,
            'totalCustomersChange' => self::percentChange($yesterdayCustomers, $todayCustomers),
            'avgOrderValue' => $todayAvg,
            'avgOrderValueChange' => self::percentChange($yesterdayAvg, $todayAvg),
        ]);
    }

    private static function percentChange(float|int $previous, float|int $current): int
    {
        if ($previous <= 0) {
            return $current > 0 ? 100 : 0;
        }

        return (int) round((($current - $previous) / $previous) * 100);
    }
}
