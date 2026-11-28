<?php

namespace App\Http\Controllers;

use App\Models\AuthorApplication;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class AuthorApplicationController extends Controller
{
    public function create(Request $request): Response
    {
        $existing = AuthorApplication::query()
            ->where('user_id', $request->user()->id)
            ->latest()
            ->first();

        return Inertia::render('author/apply', [
            'application' => $existing,
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'reason' => ['required', 'string', 'min:20', 'max:2000'],
        ]);

        $hasPending = AuthorApplication::query()
            ->where('user_id', $request->user()->id)
            ->where('status', 'pending')
            ->exists();

        if ($hasPending) {
            return back()->with('error', 'You already have a pending application.');
        }

        AuthorApplication::create([
            'user_id' => $request->user()->id,
            'reason' => $data['reason'],
            'status' => 'pending',
        ]);

        return redirect()->route('dashboard')->with('success', 'Application submitted.');
    }
}
