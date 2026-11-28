<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Story;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'story_id' => ['required', 'exists:stories,id'],
            'body' => ['required', 'string', 'min:1', 'max:2000'],
        ]);

        $story = Story::query()->whereKey($data['story_id'])->firstOrFail();

        if (! $story->isPublished() && ! $request->user()->isAuthor()) {
            abort(403);
        }

        Comment::create([
            'story_id' => $story->id,
            'user_id' => $request->user()->id,
            'body' => $data['body'],
            'status' => 'visible',
        ]);

        return back()->with('success', 'Comment added.');
    }

    public function destroy(Comment $comment): RedirectResponse
    {
        $user = request()->user();

        if ($comment->user_id !== $user->id && ! $user->isAdmin()) {
            abort(403);
        }

        $comment->delete();

        return back()->with('success', 'Comment deleted.');
    }
}
