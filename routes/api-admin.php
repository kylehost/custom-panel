<?php

use Illuminate\Support\Facades\Route;
use Pterodactyl\Http\Controllers\Api\Admin;

Route::group(['prefix' => '/nova'], function () {
    Route::get('/version', [Admin\Nova\VersionController::class, 'handle']);
    Route::get('/messages', [Admin\Nova\VersionController::class, 'messages']);

    Route::get('/eggs', [Admin\Nova\SettingsController::class, 'getEggs']);

    Route::post('/settings', [Admin\Nova\SettingsController::class, 'updateSettings']);
    Route::delete('/settings', [Admin\Nova\SettingsController::class, 'deleteSettings']);

    Route::get('/assets', [Admin\Nova\AssetController::class, 'index']);
    Route::post('/assets', [Admin\Nova\AssetController::class, 'upload']);
    Route::delete('/assets/{id}', [Admin\Nova\AssetController::class, 'delete']);
});
