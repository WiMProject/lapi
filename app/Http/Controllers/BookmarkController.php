<?php

namespace App\Http\Controllers;

use App\Models\Bookmark;
use App\Models\Story;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class BookmarkController extends Controller
{
    public function index(): Response
    {
        $bookmarks = Bookmark::query()
            ->where('user_id', auth()->id())
            ->with('story.author:id,name', 'story.category:id,name')
            ->latest()
            ->paginate(20);

        return Inertia::render('bookmarks/index', [
            'bookmarks' => $bookmarks,
        ]);
    }

    public function store(Story $story): RedirectResponse
    {
        Bookmark::firstOrCreate([
            'user_id' => auth()->id(),
            'story_id' => $story->id,
        ]);

        return back()->with('success', 'Bookmarked.');
    }

    public function destroy(Story $story): RedirectResponse
    {
        Bookmark::query()
            ->where('user_id', auth()->id())
            ->where('story_id', $story->id)
            ->delete();

        return back()->with('success', 'Bookmark removed.');
    }
}
