<?php

namespace App\Http\Controllers\Author;

use App\Http\Controllers\Controller;
use App\Models\Chapter;
use App\Models\Story;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ChapterController extends Controller
{
    public function index(Story $story): Response
    {
        $this->authorizeOwner($story, request());

        $chapters = $story->chapters()->withTrashed()->get();

        return Inertia::render('author/chapters/index', [
            'story' => $story,
            'chapters' => $chapters,
        ]);
    }

    public function create(Story $story): Response
    {
        $this->authorizeOwner($story, request());

        return Inertia::render('author/chapters/create', [
            'story' => $story,
        ]);
    }

    public function store(Request $request, Story $story): RedirectResponse
    {
        $this->authorizeOwner($story, $request);

        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'position' => ['required', 'integer', 'min:1'],
            'status' => ['required', Rule::in(['draft', 'published'])],
        ]);

        $chapter = new Chapter;
        $chapter->story()->associate($story);
        $chapter->title = $data['title'];
        $chapter->slug = $this->uniqueSlug($story, $data['title']);
        $chapter->content = $data['content'];
        $chapter->position = $data['position'];
        $chapter->status = $data['status'];
        if ($data['status'] === 'published') {
            $chapter->published_at = now();
        }
        $chapter->save();

        return redirect()->route('author.chapters.index', $story)
            ->with('success', 'Chapter created.');
    }

    public function edit(Story $story, Chapter $chapter): Response
    {
        $this->authorizeOwner($story, request());

        return Inertia::render('author/chapters/edit', [
            'story' => $story,
            'chapter' => $chapter,
        ]);
    }

    public function update(Request $request, Story $story, Chapter $chapter): RedirectResponse
    {
        $this->authorizeOwner($story, $request);

        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string'],
            'position' => ['required', 'integer', 'min:1'],
            'status' => ['required', Rule::in(['draft', 'published'])],
        ]);

        $chapter->title = $data['title'];
        $chapter->content = $data['content'];
        $chapter->position = $data['position'];
        $chapter->status = $data['status'];
        if ($data['status'] === 'published' && ! $chapter->published_at) {
            $chapter->published_at = now();
        }
        if ($data['status'] === 'draft') {
            $chapter->published_at = null;
        }
        $chapter->save();

        return redirect()->route('author.chapters.index', $story)
            ->with('success', 'Chapter updated.');
    }

    public function destroy(Story $story, Chapter $chapter): RedirectResponse
    {
        $this->authorizeOwner($story, request());

        $chapter->delete();

        return redirect()->route('author.chapters.index', $story)
            ->with('success', 'Chapter deleted.');
    }

    private function authorizeOwner(Story $story, Request $request): void
    {
        if ($story->user_id !== $request->user()->id && ! $request->user()->isAdmin()) {
            abort(403);
        }
    }

    private function uniqueSlug(Story $story, string $title): string
    {
        $base = Str::slug($title) ?: 'chapter';
        $slug = $base;
        $i = 2;
        while (Chapter::where('story_id', $story->id)->where('slug', $slug)->exists()) {
            $slug = $base.'-'.$i;
            $i++;
        }

        return $slug;
    }
}
