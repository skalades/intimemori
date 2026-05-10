<?php

namespace App\Http\Controllers;

use App\Models\Crew;
use App\Models\CrewAssignment;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CrewController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $crews = Crew::orderBy('name', 'asc')->paginate(10);

        return Inertia::render('Crews/Index', [
            'crews' => $crews,
        ]);
    }

    /**
     * Display a listing of crew fees.
     */
    public function fees()
    {
        $assignments = CrewAssignment::with(['crew', 'booking.client'])
            ->orderBy('created_at', 'desc')
            ->paginate(15);

        return Inertia::render('Crews/Fees', [
            'assignments' => $assignments,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Crews/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'bank_account' => 'nullable|string|max:255',
            'is_active' => 'boolean',
        ]);

        Crew::create($validated);

        return redirect()->route('crews.index')
            ->with('success', 'Crew berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Crew $crew)
    {
        return redirect()->route('crews.index');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Crew $crew)
    {
        return Inertia::render('Crews/Edit', [
            'crew' => $crew,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Crew $crew)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'role' => 'required|string|max:255',
            'phone' => 'required|string|max:20',
            'bank_account' => 'nullable|string|max:255',
            'is_active' => 'boolean',
        ]);

        $crew->update($validated);

        return redirect()->route('crews.index')
            ->with('success', 'Crew berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Crew $crew)
    {
        $crew->delete();

        return redirect()->route('crews.index')
            ->with('success', 'Crew berhasil dihapus.');
    }
}
