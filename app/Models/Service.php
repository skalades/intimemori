<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected $fillable = ['name', 'category', 'description', 'base_price', 'duration', 'is_active'];

    public function packages()
    {
        return $this->hasMany(Package::class);
    }
}
