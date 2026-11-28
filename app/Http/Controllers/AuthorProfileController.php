<?php

namespace App\Http\Controllers;

use App\Models\Story;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class AuthorProfileController extends Controller
{
    public function show(User $user): Response
    {
        $stories = Story::query()
            ->where('user_id', $user->id)
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->latest('published_at')
            ->paginate(12);

        return Inertia::render('authors/show', [
            'author' => $user,
            'stories' => $stories,
        ]);
    }
}
