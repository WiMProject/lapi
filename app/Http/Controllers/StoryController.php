<?php

namespace App\Http\Controllers;

use App\Models\Story;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Story::query()
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->with('author:id,name')
            ->latest('published_at');

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%'.$search.'%')
                    ->orWhere('synopsis', 'like', '%'.$search.'%');
            });
        }

        $stories = $query->paginate(12)->withQueryString();

        return Inertia::render('stories/index', [
            'stories' => $stories,
            'filters' => ['q' => $search],
        ]);
    }

    public function show(string $slug): Response
    {
        $story = Story::where('slug', $slug)
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->with('author:id,name')
            ->first();

        if (! $story) {
            abort(404, 'Story not found.');
        }

        $comments = $story->comments()
            ->where('status', 'visible')
            ->with('user:id,name')
            ->latest()
            ->get();

        return Inertia::render('stories/show', [
            'story' => $story,
            'comments' => $comments,
        ]);
    }
}
