<?php

use Illuminate\Support\Facades\Route;

// This backend is API-only (see routes/api.php) — the storefront and admin
// panel are separate React apps. This file just confirms the API is running
// if someone visits the bare domain in a browser.
Route::get('/', function () {
    return response()->json(['message' => "Chick's Pops API is running.", 'docs' => '/api']);
});
