<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Story;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class StoryController extends Controller
{
    public function index(Request $request): Response
    {
        $stories = Story::query()
            ->with('author:id,name')
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return Inertia::render('admin/stories/index', [
            'stories' => $stories,
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/stories/create', [
            'categories' => Category::query()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'synopsis' => ['nullable', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'cover_image' => ['nullable', 'image', 'max:2048'],
            'status' => ['required', Rule::in(['draft', 'published'])],
        ]);

        $story = new Story;
        $story->user_id = $request->user()->id;
        $story->title = $data['title'];
        $story->category_id = $data['category_id'] ?? null;
        $story->slug = Story::generateSlug($data['title']);
        $story->synopsis = $data['synopsis'] ?? null;
        $story->content = $data['content'];
        $story->status = $data['status'];

        if ($request->hasFile('cover_image')) {
            $stored = $request->file('cover_image')->store('stories/covers', 'public');
            $story->cover_image = $stored === false ? null : $stored;
        }

        if ($data['status'] === 'published') {
            $story->published_at = now();
        }

        $story->save();

        return redirect()->route('admin.stories.index')
            ->with('success', 'Story created successfully.');
    }

    public function edit(Story $story): Response
    {
        return Inertia::render('admin/stories/edit', [
            'story' => $story,
            'categories' => Category::query()->orderBy('name')->get(['id', 'name', 'slug']),
        ]);
    }

    public function update(Request $request, Story $story): RedirectResponse
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'category_id' => ['nullable', 'exists:categories,id'],
            'synopsis' => ['nullable', 'string', 'max:1000'],
            'content' => ['required', 'string'],
            'cover_image' => ['nullable', 'image', 'max:2048'],
            'remove_cover' => ['nullable', 'boolean'],
            'status' => ['required', Rule::in(['draft', 'published'])],
        ]);

        $story->title = $data['title'];
        $story->category_id = $data['category_id'] ?? null;
        $story->synopsis = $data['synopsis'] ?? null;
        $story->content = $data['content'];
        $story->status = $data['status'];

        if ($data['status'] === 'published' && ! $story->published_at) {
            $story->published_at = now();
        }
        if ($data['status'] === 'draft') {
            $story->published_at = null;
        }

        if ($request->boolean('remove_cover') && $story->cover_image) {
            Storage::disk('public')->delete($story->cover_image);
            $story->cover_image = null;
        }

        if ($request->hasFile('cover_image')) {
            if ($story->cover_image) {
                Storage::disk('public')->delete($story->cover_image);
            }
            $stored = $request->file('cover_image')->store('stories/covers', 'public');
            $story->cover_image = $stored === false ? $story->cover_image : $stored;
        }

        $story->save();

        return redirect()->route('admin.stories.index')
            ->with('success', 'Story updated successfully.');
    }

    public function destroy(Story $story): RedirectResponse
    {
        if ($story->cover_image) {
            Storage::disk('public')->delete($story->cover_image);
        }

        $story->delete();

        return redirect()->route('admin.stories.index')
            ->with('success', 'Story deleted successfully.');
    }

    public function restore(int $id): RedirectResponse
    {
        Story::withTrashed()->findOrFail($id)->restore();

        return back()->with('success', 'Story restored.');
    }
}
