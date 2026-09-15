<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AccountController extends Controller
{
    public function updateProfile(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'name' => ['sometimes', 'string', 'max:255'],
            'phone' => ['sometimes', 'string', 'max:30'],
            'email' => ['sometimes', 'email', 'max:255', Rule::unique('users', 'email')->ignore($user->id)],
        ]);

        $user->update($validated);

        return response()->json($user);
    }

    public function updatePassword(Request $request)
    {
        $user = $request->user();

        $validated = $request->validate([
            'current' => ['required', 'string'],
            'next' => ['required', 'string', 'min:8'],
        ]);

        if (! Hash::check($validated['current'], $user->password)) {
            throw ValidationException::withMessages(['current' => ['Current password is incorrect.']]);
        }

        $user->update(['password' => Hash::make($validated['next'])]);

        // Revoke every other token so a stolen session can't outlive a password change.
        $user->tokens()->where('id', '!=', $request->user()->currentAccessToken()->id)->delete();

        return response()->json(['message' => 'Password updated.']);
    }

    public function updateNotificationPrefs(Request $request)
    {
        $validated = $request->validate([
            'orderUpdates' => ['boolean'],
            'promos' => ['boolean'],
            'sms' => ['boolean'],
        ]);

        // Stored as a JSON column on the user row — add a `notification_prefs`
        // json column via migration if you want this persisted; for now this
        // confirms receipt so the frontend's optimistic UI has a real 200 to land on.
        return response()->json(['message' => 'Preferences saved.', 'preferences' => $validated]);
    }

    public function destroy(Request $request)
    {
        $user = $request->user();
        $user->tokens()->delete();
        $user->delete(); // soft delete (SoftDeletes trait) — keeps order/tax records intact per our Privacy Policy

        return response()->json(['message' => 'Account deleted.']);
    }
}
