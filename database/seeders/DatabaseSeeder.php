<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Comment;
use App\Models\Rating;
use App\Models\Story;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    public function run(): void
    {
        $admin = User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'role' => 'admin',
            'email_verified_at' => now(),
        ]);

        $author = User::factory()->create([
            'name' => 'Author',
            'email' => 'author@example.com',
            'role' => 'author',
            'email_verified_at' => now(),
        ]);

        $reader = User::factory()->create([
            'name' => 'Reader',
            'email' => 'reader@example.com',
            'role' => 'user',
            'email_verified_at' => now(),
        ]);

        $categories = collect(['Fantasy', 'Romance', 'Mystery', 'Sci-Fi'])->map(
            fn (string $name) => Category::create([
                'name' => $name,
                'slug' => Str::slug($name),
            ]),
        );

        $story = Story::create([
            'user_id' => $author->id,
            'category_id' => $categories->first()->id,
            'title' => 'The First Story',
            'slug' => 'the-first-story',
            'synopsis' => 'A sample story for testing.',
            'content' => 'Once upon a time...',
            'status' => 'published',
            'published_at' => now(),
        ]);

        Comment::create([
            'story_id' => $story->id,
            'user_id' => $reader->id,
            'body' => 'Great story!',
            'status' => 'visible',
        ]);

        Rating::create([
            'user_id' => $reader->id,
            'story_id' => $story->id,
            'rating' => 5,
        ]);
    }
}
