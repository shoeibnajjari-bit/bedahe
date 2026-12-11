<?php

return [
    'name' => env('APP_NAME', 'Bedahe'),
    'env' => env('APP_ENV', 'production'),
    'debug' => (bool) env('APP_DEBUG', false),
    'url' => env('APP_URL', 'http://localhost'),
    'timezone' => env('APP_TIMEZONE', 'Asia/Tehran'),
    'locale' => env('APP_LOCALE', 'fa'),
    'fallback_locale' => env('APP_FALLBACK_LOCALE', 'en'),
    'faker_locale' => env('APP_FAKER_LOCALE', 'fa_IR'),
    'cipher' => 'AES-256-CBC',
    // Temporary bootstrap-only key. The installer replaces it with a fresh random key.
    'key' => env('APP_KEY') ?: 'base64:QmVkYWhlVGVtcG9yYXJ5SW5zdGFsbEtleTIwMjZBQkM=',
    'previous_keys' => array_filter(explode(',', env('APP_PREVIOUS_KEYS', ''))),
    'maintenance' => ['driver' => 'file'],
];
