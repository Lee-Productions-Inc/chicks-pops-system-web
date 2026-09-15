<?php

// 🔧 SECURITY: origins come from FRONTEND_URLS in .env — never set
// 'allowed_origins' => ['*'] here once you're handling logins/cookies,
// since that would let any website make authenticated requests on a
// user's behalf.
return [
    'paths' => ['api/*', 'sanctum/csrf-cookie'],

    'allowed_methods' => ['*'],

    'allowed_origins' => array_map('trim', explode(',', env('FRONTEND_URLS', 'http://localhost:5173'))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['*'],

    'exposed_headers' => [],

    'max_age' => 0,

    // true only if you switch to cookie-based Sanctum auth; the Bearer-token
    // flow used by this app's frontends does not require it.
    'supports_credentials' => true,
];
