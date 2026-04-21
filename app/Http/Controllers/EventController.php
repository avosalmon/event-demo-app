<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use Inertia\Inertia;

class EventController extends Controller
{
    /**
     * Display the specified resource.
     */
    public function show()
    {
        $registrations = Registration::all();

        return Inertia::render('event', [
            'registrations' => $registrations,
        ]);
    }
}
