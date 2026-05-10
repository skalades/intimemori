<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ExpenseSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        \App\Models\Expense::create([
            'category' => 'Transport',
            'amount' => 150000,
            'date' => '2026-05-01',
            'note' => 'Bensin untuk event Wedding di Gedung A',
        ]);

        \App\Models\Expense::create([
            'category' => 'Konsumsi',
            'amount' => 200000,
            'date' => '2026-05-02',
            'note' => 'Makan siang crew 5 orang',
        ]);

        \App\Models\Expense::create([
            'category' => 'Alat',
            'amount' => 500000,
            'date' => '2026-05-03',
            'note' => 'Sewa lensa 50mm f/1.2',
        ]);

        \App\Models\Expense::create([
            'category' => 'Marketing',
            'amount' => 300000,
            'date' => '2026-05-04',
            'note' => 'Instagram Ads 3 hari',
        ]);

        \App\Models\Expense::create([
            'category' => 'Operasional',
            'amount' => 100000,
            'date' => '2026-05-05',
            'note' => 'Parkir dan tol',
        ]);
    }
}
