<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use App\Models\Report;
use App\Models\Story;
use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/dashboard', [
            'stats' => [
                'users' => User::count(),
                'authors' => User::where('role', 'author')->count(),
                'stories' => Story::count(),
                'published' => Story::where('status', 'published')->count(),
                'drafts' => Story::where('status', 'draft')->count(),
                'comments' => Comment::count(),
                'reports' => Report::where('status', 'open')->count(),
            ],
        ]);
    }
}
