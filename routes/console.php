<?php

use Illuminate\Support\Facades\Artisan;

Artisan::command('bedahe:status', function () {
    $this->info(config('app.name').' application is ready.');
})->purpose('Show the Bedahe application status.');
