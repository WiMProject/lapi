<?php

namespace App\Http\Controllers;

use App\Models\Bookmark;
use App\Models\Comment;
use App\Models\Rating;
use App\Models\ReadingProgress;
use App\Models\Report;
use App\Models\Story;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        $user = auth()->user();

        $data = [
            'role' => $user->role,
        ];

        if ($user->isAdmin()) {
            $data['stats'] = [
                'users' => User::count(),
                'stories' => Story::count(),
                'published' => Story::where('status', 'published')->count(),
                'comments' => Comment::count(),
                'reports' => Report::where('status', 'open')->count(),
            ];
        } elseif ($user->isAuthor()) {
            $data['stats'] = [
                'stories' => Story::where('user_id', $user->id)->count(),
                'published' => Story::where('user_id', $user->id)->where('status', 'published')->count(),
                'drafts' => Story::where('user_id', $user->id)->where('status', 'draft')->count(),
                'comments' => Comment::whereIn('story_id', Story::where('user_id', $user->id)->pluck('id'))->count(),
            ];
            $data['recentStories'] = Story::where('user_id', $user->id)->latest()->limit(5)->get(['id', 'title', 'status', 'slug']);
        } else {
            $data['stats'] = [
                'bookmarks' => Bookmark::where('user_id', $user->id)->count(),
                'comments' => Comment::where('user_id', $user->id)->count(),
                'ratings' => Rating::where('user_id', $user->id)->count(),
                'reading' => ReadingProgress::where('user_id', $user->id)->count(),
            ];
            $data['recentBookmarks'] = Bookmark::where('user_id', $user->id)->with('story:id,title,slug,cover_image')->latest()->limit(5)->get();
            $data['recentProgress'] = ReadingProgress::where('user_id', $user->id)->with('story:id,title,slug', 'chapter:id,title,position')->latest('updated_at')->limit(5)->get();
        }

        return Inertia::render('dashboard', $data);
    }
}
