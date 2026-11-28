<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuthorApplication;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class AuthorApplicationController extends Controller
{
    public function index(): Response
    {
        $applications = AuthorApplication::query()
            ->with('user:id,name,email', 'reviewer:id,name')
            ->latest()
            ->paginate(20);

        return Inertia::render('admin/author-applications/index', [
            'applications' => $applications,
        ]);
    }

    public function update(Request $request, AuthorApplication $application): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['approved', 'rejected'])],
            'review_notes' => ['nullable', 'string', 'max:2000'],
        ]);

        $application->status = $data['status'];
        $application->reviewed_by = $request->user()->id;
        $application->reviewed_at = now();
        $application->review_notes = $data['review_notes'] ?? null;
        $application->save();

        if ($data['status'] === 'approved') {
            $user = User::find($application->user_id);
            if ($user && $user->role === 'user') {
                $user->role = 'author';
                $user->save();
            }
        }

        return back()->with('success', 'Application updated.');
    }
}
