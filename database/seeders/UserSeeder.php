<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Create roles
        $roles = [
            'Super Admin',
            'Admin Operasional',
            'Keuangan',
            'Crew / Fotografer',
            'Gudang / Logistik',
        ];

        foreach ($roles as $roleName) {
            Role::firstOrCreate(['name' => $roleName]);
        }

        // Create Super Admin
        $superAdmin = User::firstOrCreate([
            'email' => 'admin@intimemori.com',
        ], [
            'name' => 'Super Admin',
            'password' => bcrypt('password'),
        ]);
        $superAdmin->assignRole('Super Admin');

        // Create Admin Operasional
        $adminOp = User::firstOrCreate([
            'email' => 'operasional@intimemori.com',
        ], [
            'name' => 'Admin Operasional',
            'password' => bcrypt('password'),
        ]);
        $adminOp->assignRole('Admin Operasional');

        // Create Keuangan
        $keuangan = User::firstOrCreate([
            'email' => 'keuangan@intimemori.com',
        ], [
            'name' => 'Keuangan',
            'password' => bcrypt('password'),
        ]);
        $keuangan->assignRole('Keuangan');
    }
}
