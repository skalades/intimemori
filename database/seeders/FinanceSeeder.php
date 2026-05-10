<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class FinanceSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create Client
        $client = \App\Models\Client::create([
            'name' => 'John Doe',
            'phone' => '081234567890',
            'email' => 'johndoe@example.com',
            'social_media' => '@johndoe',
            'notes' => 'Klien loyal',
            'status' => 'active',
        ]);

        // 2. Create Service & Package
        $service = \App\Models\Service::create([
            'name' => 'Wedding Photography',
            'category' => 'Wedding',
            'description' => 'Paket foto pernikahan lengkap',
            'base_price' => 5000000,
            'duration' => 8,
            'is_active' => true,
        ]);

        $package = \App\Models\Package::create([
            'service_id' => $service->id,
            'name' => 'Gold Package',
            'price' => 7500000,
            'details' => '2 Fotografer, 1 Videografer, Album 20 hal',
            'is_active' => true,
        ]);

        // 3. Create Booking
        $booking = \App\Models\Booking::create([
            'client_id' => $client->id,
            'package_id' => $package->id,
            'event_date' => '2026-06-15',
            'location' => 'Hotel Mulia',
            'status' => 'confirmed',
            'notes' => 'Acara mulai jam 10 pagi',
        ]);

        // 4. Create Invoice
        $invoice = \App\Models\Invoice::create([
            'booking_id' => $booking->id,
            'total_amount' => $package->price,
            'dp_amount' => $package->price * 0.3, // 30% DP
            'status' => 'partial',
            'dp_paid_at' => '2026-05-10',
        ]);

        // 5. Create Payment
        \App\Models\Payment::create([
            'invoice_id' => $invoice->id,
            'amount' => $invoice->dp_amount,
            'method' => 'transfer',
            'paid_at' => '2026-05-10',
            'note' => 'Pembayaran DP',
        ]);
    }
}
