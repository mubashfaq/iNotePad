<?php

use App\Http\Controllers\Api\NoteController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Support\Facades\Route;

// Route::get('/test', function () {
//   return response()->json(['message' => 'working fine']);
// });

Route::apiResource('users', UserController::class);
Route::post('/login', [UserController::class, 'login'])->name('userLogin');

// Protect notes API with sanctum auth
Route::middleware('auth:sanctum')->group(function () {
  Route::apiResource('notes', NoteController::class);
  Route::post('/logout', [UserController::class, 'logout'])->name('logout');
  Route::get('/me', [UserController::class, 'me']);
});

