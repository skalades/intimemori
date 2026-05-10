<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Booking extends Model
{
    protected $fillable = ['client_id', 'package_id', 'event_date', 'location', 'status', 'notes'];

    protected $casts = [
        'event_date' => 'date',
    ];

    public function client()
    {
        return $this->belongsTo(Client::class);
    }

    public function package()
    {
        return $this->belongsTo(Package::class);
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class);
    }

    public function assignments()
    {
        return $this->hasMany(CrewAssignment::class);
    }

    public function crews()
    {
        return $this->belongsToMany(Crew::class, 'crew_assignments')
            ->withPivot('fee', 'note', 'confirmed_at')
            ->withTimestamps();
    }
}
