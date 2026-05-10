<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CrewAssignment extends Model
{
    protected $fillable = [
        'booking_id',
        'crew_id',
        'fee',
        'note',
        'confirmed_at',
    ];

    protected $casts = [
        'confirmed_at' => 'datetime',
        'fee' => 'decimal:2',
    ];

    public function booking()
    {
        return $this->belongsTo(Booking::class);
    }

    public function crew()
    {
        return $this->belongsTo(Crew::class);
    }
}
