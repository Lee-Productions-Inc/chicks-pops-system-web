<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\InventoryItem;
use Illuminate\Http\Request;

class InventoryController extends Controller
{
    public function index()
    {
        return response()->json(InventoryItem::orderBy('name')->get());
    }

    public function store(Request $request)
    {
        $validated = $this->validated($request);

        return response()->json(InventoryItem::create($validated), 201);
    }

    public function update(Request $request, InventoryItem $inventoryItem)
    {
        $validated = $this->validated($request);

        $inventoryItem->update($validated);

        return response()->json($inventoryItem->fresh());
    }

    public function destroy(InventoryItem $inventoryItem)
    {
        $inventoryItem->delete();

        return response()->json(['message' => 'Item removed.']);
    }

    private function validated(Request $request): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'category' => ['required', 'string', 'max:100'],
            'stock' => ['required', 'numeric', 'min:0'],
            'unit' => ['required', 'string', 'max:20'],
        ]);
    }
}
