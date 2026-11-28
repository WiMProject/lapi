<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CommentController extends Controller
{
    public function index(Request $request): Response
    {
        $comments = Comment::query()
            ->with('user:id,name', 'story:id,title,slug')
            ->when($request->string('status')->toString(), fn ($q, $s) => $q->where('status', $s))
            ->latest()
            ->paginate(30);

        return Inertia::render('admin/comments/index', [
            'comments' => $comments,
        ]);
    }

    public function update(Request $request, Comment $comment): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['visible', 'hidden'])],
        ]);

        $comment->status = $data['status'];
        $comment->save();

        return back()->with('success', 'Comment updated.');
    }

    public function destroy(Comment $comment): RedirectResponse
    {
        $comment->delete();

        return back()->with('success', 'Comment deleted.');
    }

    public function restore(int $id): RedirectResponse
    {
        Comment::withTrashed()->findOrFail($id)->restore();

        return back()->with('success', 'Comment restored.');
    }
}
