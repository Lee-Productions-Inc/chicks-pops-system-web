<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class CustomerController extends Controller
{
    public function index(Request $request)
    {
        $query = User::withCount('orders')->withSum('orders as total_spent', 'total');

        if ($request->filled('search')) {
            $search = $request->string('search');
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%"));
        }

        return response()->json($query->orderBy('name')->get());
    }

    public function show(User $customer)
    {
        return response()->json($customer->load('orders', 'addresses'));
    }

    public function updateStatus(Request $request, User $customer)
    {
        $validated = $request->validate(['status' => ['required', 'in:Active,Blocked']]);

        $customer->update(['status' => $validated['status']]);

        if ($validated['status'] === 'Blocked') {
            // A blocked customer's existing sessions shouldn't keep working.
            $customer->tokens()->delete();
        }

        return response()->json($customer);
    }
}
