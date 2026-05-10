<?php

namespace App\Http\Controllers;

use App\Models\Booking;
use App\Models\Client;
use App\Models\Package;
use App\Models\Crew;
use App\Models\CrewAssignment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index()
    {
        $bookings = Booking::with(['client', 'package.service', 'crews'])->latest()->get();
        return Inertia::render('Bookings/Index', [
            'bookings' => $bookings
        ]);
    }

    public function create()
    {
        $clients = Client::all();
        $packages = Package::with('service')->where('is_active', true)->get();
        return Inertia::render('Bookings/Create', [
            'clients' => $clients,
            'packages' => $packages
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'package_id' => 'required|exists:packages,id',
            'event_date' => 'required|date',
            'location' => 'required|string|max:255',
            'status' => 'required|in:pending,confirmed,on_progress,completed,canceled',
            'notes' => 'nullable|string',
        ]);

        $booking = Booking::create($validated);

        // Create invoice otomatis dari paket
        $package = Package::find($validated['package_id']);
        $booking->invoice()->create([
            'total_amount' => $package->price,
            'dp_amount' => 0, // Default 0, bisa diupdate nanti
            'status' => 'pending',
        ]);

        return redirect()->route('bookings.index')
            ->with('success', 'Booking created successfully with invoice.');
    }

    public function edit(Booking $booking)
    {
        $clients = Client::all();
        $packages = Package::with('service')->where('is_active', true)->get();
        $crews = Crew::where('is_active', true)->get();
        $booking->load('crews'); // Load current crews with pivot data

        // Find crews that are already assigned to other bookings on the same date
        $busyCrewIds = CrewAssignment::whereHas('booking', function ($query) use ($booking) {
                $query->where('event_date', $booking->event_date)
                      ->where('id', '!=', $booking->id); // Exclude current booking
            })
            ->pluck('crew_id')
            ->toArray();

        return Inertia::render('Bookings/Edit', [
            'booking' => $booking,
            'clients' => $clients,
            'packages' => $packages,
            'crews' => $crews,
            'busyCrewIds' => $busyCrewIds,
        ]);
    }

    public function update(Request $request, Booking $booking)
    {
        $validated = $request->validate([
            'client_id' => 'required|exists:clients,id',
            'package_id' => 'required|exists:packages,id',
            'event_date' => 'required|date',
            'location' => 'required|string|max:255',
            'status' => 'required|in:pending,confirmed,on_progress,completed,canceled',
            'notes' => 'nullable|string',
            'assignments' => 'nullable|array',
            'assignments.*.crew_id' => 'required|exists:crews,id',
            'assignments.*.fee' => 'required|numeric|min:0',
            'assignments.*.note' => 'nullable|string',
        ]);

        $booking->update($validated);

        // Handle assignments
        if (isset($validated['assignments'])) {
            $syncData = [];
            foreach ($validated['assignments'] as $assignment) {
                $syncData[$assignment['crew_id']] = [
                    'fee' => $assignment['fee'],
                    'note' => $assignment['note'] ?? null,
                ];
            }
            $booking->crews()->sync($syncData);
        } else {
            $booking->crews()->sync([]); // Clear if none
        }

        return redirect()->route('bookings.index')
            ->with('success', 'Booking updated successfully with crew assignments.');
    }

    public function destroy(Booking $booking)
    {
        $booking->delete();

        return redirect()->route('bookings.index')
            ->with('success', 'Booking deleted successfully.');
    }
}
