<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

/*
|--------------------------------------------------------------------------
| App bootstrap (Laravel 11/12 structure — no app/Http/Kernel.php)
|--------------------------------------------------------------------------
| If you scaffolded this project with `composer create-project laravel/laravel`,
| REPLACE the generated bootstrap/app.php with this file, then copy the
| rest of /backend's app/, database/, and routes/ folders in on top.
*/
return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        api: __DIR__.'/../routes/api.php',
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware) {
        // Required for Sanctum to authenticate SPA/token requests from the
        // admin panel and customer storefront.
        $middleware->api(prepend: [
            \Laravel\Sanctum\Http\Middleware\EnsureFrontendRequestsAreStateful::class,
        ]);

        // No custom alias needed for admin auth: Laravel's built-in 'auth'
        // middleware already accepts a guard name, so routes simply use
        // auth:admin (see config/auth.php's 'admin' guard) or auth:sanctum
        // for customers.
    })
    ->withExceptions(function (Exceptions $exceptions) {
        //
    })->create();
