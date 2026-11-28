<?php

namespace App\Http\Controllers;

use App\Models\Story;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function index(): Response
    {
        $featuredStories = Story::query()
            ->where('status', 'published')
            ->whereNotNull('published_at')
            ->where('published_at', '<=', now())
            ->with('author:id,name')
            ->latest('published_at')
            ->limit(6)
            ->get();

        return Inertia::render('welcome', [
            'featuredStories' => $featuredStories,
        ]);
    }
}
