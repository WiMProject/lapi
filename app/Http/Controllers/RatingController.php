<?php

namespace App\Http\Controllers;

use App\Models\Rating;
use App\Models\Story;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class RatingController extends Controller
{
    public function store(Request $request, Story $story): RedirectResponse
    {
        $data = $request->validate([
            'rating' => ['required', 'integer', 'min:1', 'max:5'],
        ]);

        Rating::updateOrCreate(
            ['user_id' => $request->user()->id, 'story_id' => $story->id],
            ['rating' => $data['rating']],
        );

        return back()->with('success', 'Rating saved.');
    }
}
