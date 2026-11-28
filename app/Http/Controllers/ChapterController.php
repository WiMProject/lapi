<?php

namespace App\Http\Controllers;

use App\Models\Chapter;
use App\Models\ReadingProgress;
use App\Models\Story;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    public function show(Story $story, Chapter $chapter): Response
    {
        if (! $story->isPublished() || ! $chapter->isPublished() || $chapter->story_id !== $story->id) {
            abort(404);
        }

        $chapters = $story->chapters()->where('status', 'published')->get();
        $prev = $chapters->where('position', '<', $chapter->position)->sortByDesc('position')->first();
        $next = $chapters->where('position', '>', $chapter->position)->sortBy('position')->first();

        if (auth()->check()) {
            ReadingProgress::updateOrCreate(
                ['user_id' => auth()->id(), 'story_id' => $story->id],
                ['chapter_id' => $chapter->id, 'position' => 0],
            );
        }

        return Inertia::render('chapters/show', [
            'story' => $story,
            'chapter' => $chapter,
            'chapters' => $chapters,
            'prev' => $prev,
            'next' => $next,
        ]);
    }
}
