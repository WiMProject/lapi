<?php

namespace App\Http\Controllers;

use App\Models\Bookmark;
use App\Models\Category;
use App\Models\Rating;
use App\Models\ReadingProgress;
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
            ->with('author:id,name', 'category:id,name,slug')
            ->latest('published_at');

        if ($search = $request->string('q')->toString()) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', '%'.$search.'%')
                    ->orWhere('synopsis', 'like', '%'.$search.'%');
            });
        }

        if ($category = $request->string('category')->toString()) {
            $query->whereHas('category', fn ($q) => $q->where('slug', $category));
        }

        $stories = $query->paginate(12)->withQueryString();

        return Inertia::render('stories/index', [
            'stories' => $stories,
            'filters' => ['q' => $search, 'category' => $request->string('category')->toString()],
            'categories' => Category::query()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function show(string $slug): Response
    {
        $story = Story::where('slug', $slug)
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->with('author:id,name', 'category:id,name,slug')
            ->first();

        if (! $story) {
            abort(404, 'Story not found.');
        }

        $comments = $story->comments()
            ->where('status', 'visible')
            ->with('user:id,name')
            ->latest()
            ->get();

        $chapters = $story->chapters()
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->get();

        $bookmarked = false;
        $userRating = null;
        $progress = null;
        if (auth()->check()) {
            $bookmarked = Bookmark::query()
                ->where('user_id', auth()->id())
                ->where('story_id', $story->id)
                ->exists();
            $userRating = Rating::query()
                ->where('user_id', auth()->id())
                ->where('story_id', $story->id)
                ->value('rating');
            $progress = ReadingProgress::query()
                ->where('user_id', auth()->id())
                ->where('story_id', $story->id)
                ->with('chapter:id,title,slug,position')
                ->first();
        }

        return Inertia::render('stories/show', [
            'story' => $story,
            'comments' => $comments,
            'chapters' => $chapters,
            'bookmarked' => $bookmarked,
            'userRating' => $userRating,
            'progress' => $progress,
            'averageRating' => $story->averageRating(),
        ]);
    }
}
