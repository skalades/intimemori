<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ClientController;
use App\Http\Controllers\ServiceController;
use App\Http\Controllers\PackageController;
use App\Http\Controllers\BookingController;
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\ExpenseController;
use App\Http\Controllers\CrewController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        'totalClients' => \App\Models\Client::count(),
        'totalBookings' => \App\Models\Booking::count(),
        'totalServices' => \App\Models\Service::count(),
        'upcomingBookings' => \App\Models\Booking::with(['client', 'package.service'])
            ->where('event_date', '>=', now())
            ->orderBy('event_date', 'asc')
            ->take(5)
            ->get(),
        'todayBookings' => \App\Models\Booking::with(['client', 'package.service'])
            ->whereDate('event_date', now()->toDateString())
            ->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::middleware('role:Super Admin|Admin Operasional')->group(function () {
        Route::resource('clients', ClientController::class);
        Route::resource('services', ServiceController::class);
        Route::resource('packages', PackageController::class);
        Route::resource('bookings', BookingController::class);
        Route::get('crews/fees', [CrewController::class, 'fees'])->name('crews.fees');
        Route::resource('crews', CrewController::class);
    });

    Route::middleware('role:Super Admin|Keuangan')->group(function () {
        Route::resource('invoices', InvoiceController::class);
        Route::resource('payments', PaymentController::class);
        Route::resource('expenses', ExpenseController::class);
    });
});

require __DIR__.'/auth.php';
