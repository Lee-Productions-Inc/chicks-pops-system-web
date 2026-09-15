<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class SettingsController extends Controller
{
    public function index()
    {
        return response()->json(
            Setting::all()->mapWithKeys(fn (Setting $s) => [$s->key => $s->value])
        );
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'section' => ['required', 'string'], // general | account | notifications | payments
        ]);

        $payload = $request->except(['section']);

        Setting::updateOrCreate(
            ['key' => $validated['section']],
            ['value' => $payload, 'section' => $validated['section']]
        );

        return response()->json(['message' => 'Settings saved.']);
    }

    public function updatePassword(Request $request)
    {
        $admin = $request->user();

        $validated = $request->validate([
            'current' => ['required', 'string'],
            'next' => ['required', 'string', 'min:8'],
        ]);

        if (! Hash::check($validated['current'], $admin->password)) {
            throw ValidationException::withMessages(['current' => ['Current password is incorrect.']]);
        }

        $admin->update(['password' => Hash::make($validated['next'])]);
        $admin->tokens()->where('id', '!=', $request->user()->currentAccessToken()->id)->delete();

        return response()->json(['message' => 'Password updated.']);
    }

    public function staffIndex()
    {
        return response()->json(Admin::orderBy('name')->get(['id', 'name', 'email', 'role']));
    }

    public function staffInvite(Request $request)
    {
        $validated = $request->validate([
            'email' => ['required', 'email', 'unique:admins,email'],
            'role' => ['nullable', 'string'],
        ]);

        // 🔧 In production, generate a random temporary password, email the
        // staff member an invite/reset link, and never return a plaintext
        // password in the API response as this demo stub does.
        $tempPassword = str()->random(12);

        $admin = Admin::create([
            'name' => explode('@', $validated['email'])[0],
            'email' => $validated['email'],
            'password' => Hash::make($tempPassword),
            'role' => $validated['role'] ?? 'Order Manager',
        ]);

        return response()->json($admin, 201);
    }

    public function staffDestroy(Admin $staff)
    {
        abort_if($staff->role === 'Owner', 422, 'The Owner account cannot be removed.');

        $staff->tokens()->delete();
        $staff->delete();

        return response()->json(['message' => 'Staff member removed.']);
    }
}
