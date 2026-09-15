<?php

use App\Http\Controllers\Api\Admin\AuthController as AdminAuthController;
use App\Http\Controllers\Api\Admin\CustomerController as AdminCustomerController;
use App\Http\Controllers\Api\Admin\DashboardController;
use App\Http\Controllers\Api\Admin\DeliveryController;
use App\Http\Controllers\Api\Admin\IntegrationCredentialController;
use App\Http\Controllers\Api\Admin\InventoryController;
use App\Http\Controllers\Api\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Api\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Api\Admin\ReportController;
use App\Http\Controllers\Api\Admin\SettingsController;
use App\Http\Controllers\Api\AccountController;
use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\PaymentMethodController;
use App\Http\Controllers\Api\ProductController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Customer storefront API (guard: sanctum / provider: users)
|--------------------------------------------------------------------------
*/
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{product}', [ProductController::class, 'show']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::put('/me', [AccountController::class, 'updateProfile']);
    Route::put('/me/password', [AccountController::class, 'updatePassword']);
    Route::put('/me/notifications', [AccountController::class, 'updateNotificationPrefs']);
    Route::delete('/me', [AccountController::class, 'destroy']);

    Route::get('/orders', [OrderController::class, 'index']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::get('/orders/{order}', [OrderController::class, 'show']);
    Route::post('/orders/{order}/reorder', [OrderController::class, 'reorder']);

    Route::apiResource('addresses', AddressController::class)->except(['show']);
    Route::get('/payment-methods', [PaymentMethodController::class, 'index']);
    Route::post('/payment-methods', [PaymentMethodController::class, 'store']);
    Route::delete('/payment-methods/{paymentMethod}', [PaymentMethodController::class, 'destroy']);
});

/*
|--------------------------------------------------------------------------
| Admin panel API (guard: admin / provider: admins)
|--------------------------------------------------------------------------
*/
Route::prefix('admin')->group(function () {
    Route::post('/login', [AdminAuthController::class, 'login']);

    Route::middleware('auth:admin')->group(function () {
        Route::post('/logout', [AdminAuthController::class, 'logout']);
        Route::get('/me', [AdminAuthController::class, 'me']);

        Route::get('/dashboard/summary', [DashboardController::class, 'summary']);

        Route::get('/orders', [AdminOrderController::class, 'index']);
        Route::get('/orders/{order}', [AdminOrderController::class, 'show']);
        Route::patch('/orders/{order}/status', [AdminOrderController::class, 'updateStatus']);

        Route::apiResource('products', AdminProductController::class)->except(['show']);
        Route::apiResource('inventory', InventoryController::class)->except(['show'])
            ->parameters(['inventory' => 'inventoryItem']);

        Route::get('/sales', [ReportController::class, 'sales']);
        Route::get('/reports/sales', [ReportController::class, 'salesReport']);
        Route::get('/reports/best-sellers', [ReportController::class, 'bestSellers']);

        Route::get('/deliveries', [DeliveryController::class, 'index']);
        Route::patch('/deliveries/{orderNumber}/status', [DeliveryController::class, 'updateStatus']);

        Route::get('/customers', [AdminCustomerController::class, 'index']);
        Route::get('/customers/{customer}', [AdminCustomerController::class, 'show']);
        Route::patch('/customers/{customer}/status', [AdminCustomerController::class, 'updateStatus']);

        Route::get('/settings', [SettingsController::class, 'index']);
        Route::put('/settings', [SettingsController::class, 'update']);
        Route::put('/settings/password', [SettingsController::class, 'updatePassword']);
        Route::get('/settings/staff', [SettingsController::class, 'staffIndex']);
        Route::post('/settings/staff', [SettingsController::class, 'staffInvite']);
        Route::delete('/settings/staff/{staff}', [SettingsController::class, 'staffDestroy']);
        Route::get('/settings/api-keys', [IntegrationCredentialController::class, 'index']);
        Route::put('/settings/api-keys', [IntegrationCredentialController::class, 'update']);
    });
});
