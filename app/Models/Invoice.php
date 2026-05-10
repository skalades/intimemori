<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Invoice extends Model
{
    protected $fillable = [
        'booking_id',
        'total_amount',
        'dp_amount',
        'dp_paid_at',
        'status',
    ];

    protected $casts = [
        'dp_paid_at' => 'datetime',
        'total_amount' => 'decimal:2',
        'dp_amount' => 'decimal:2',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    public function payments()
    {
        return $this->hasMany(Payment::class);
    }
}
