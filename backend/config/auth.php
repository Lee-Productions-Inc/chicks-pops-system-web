<?php

// This is a trimmed config/auth.php — copy your framework's generated file
// and replace just the 'guards' and 'providers' arrays below with these.
// Keeping two separate guards means an admin's token can never be used to
// call a customer-only route, and vice versa.
return [

    'defaults' => [
        'guard' => 'sanctum',
        'passwords' => 'users',
    ],

    'guards' => [
        // Customer storefront — routes protected with `auth:sanctum`.
        'sanctum' => [
            'driver' => 'sanctum',
            'provider' => 'users',
        ],
        // Admin panel — routes protected with `auth:admin`.
        'admin' => [
            'driver' => 'sanctum',
            'provider' => 'admins',
        ],
    ],

    'providers' => [
        'users' => [
            'driver' => 'eloquent',
            'model' => App\Models\User::class,
        ],
        'admins' => [
            'driver' => 'eloquent',
            'model' => App\Models\Admin::class,
        ],
    ],

    'passwords' => [
        'users' => [
            'provider' => 'users',
            'table' => 'password_reset_tokens',
            'expire' => 60,
            'throttle' => 60,
        ],
    ],

    'password_timeout' => 10800,

];
