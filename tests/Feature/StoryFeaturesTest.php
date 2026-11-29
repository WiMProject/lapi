<?php

use App\Models\Story;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;

uses(RefreshDatabase::class);

test('guest can view stories index', function () {
    $response = $this->get(route('stories.index'));
    $response->assertOk();
});

test('guest can view a published story', function () {
    $author = User::factory()->create(['role' => 'author', 'email_verified_at' => now()]);
    $story = Story::factory()->create([
        'user_id' => $author->id,
        'status' => 'published',
        'published_at' => now(),
    ]);

    $response = $this->get(route('stories.show', $story->slug));
    $response->assertOk();
});

test('guest cannot view a draft story', function () {
    $author = User::factory()->create(['role' => 'author', 'email_verified_at' => now()]);
    $story = Story::factory()->create([
        'user_id' => $author->id,
        'status' => 'draft',
    ]);

    $response = $this->get(route('stories.show', $story->slug));
    $response->assertNotFound();
});

test('authenticated user can comment on a story', function () {
    $author = User::factory()->create(['role' => 'author', 'email_verified_at' => now()]);
    $reader = User::factory()->create(['role' => 'user', 'email_verified_at' => now()]);
    $story = Story::factory()->create([
        'user_id' => $author->id,
        'status' => 'published',
        'published_at' => now(),
    ]);

    $this->actingAs($reader);

    $response = $this->post(route('comments.store', $story), [
        'story_id' => $story->id,
        'body' => 'Nice story!',
    ]);

    $response->assertRedirect();
    $this->assertDatabaseHas('comments', [
        'story_id' => $story->id,
        'user_id' => $reader->id,
        'body' => 'Nice story!',
    ]);
});

test('author can create a story', function () {
    $author = User::factory()->create(['role' => 'author', 'email_verified_at' => now()]);

    $this->actingAs($author);

    $response = $this->post(route('author.stories.store'), [
        'title' => 'My New Story',
        'content' => 'Story content here.',
        'status' => 'draft',
    ]);

    $response->assertRedirect(route('author.stories.index'));
    $this->assertDatabaseHas('stories', [
        'title' => 'My New Story',
        'user_id' => $author->id,
    ]);
});

test('reader cannot create a story', function () {
    $reader = User::factory()->create(['role' => 'user', 'email_verified_at' => now()]);

    $this->actingAs($reader);

    $response = $this->get(route('author.stories.create'));
    $response->assertForbidden();
});

test('admin can access admin dashboard', function () {
    $admin = User::factory()->create(['role' => 'admin', 'email_verified_at' => now()]);

    $this->actingAs($admin);

    $response = $this->get(route('admin.dashboard'));
    $response->assertOk();
});

test('non-admin cannot access admin dashboard', function () {
    $user = User::factory()->create(['role' => 'user', 'email_verified_at' => now()]);

    $this->actingAs($user);

    $response = $this->get(route('admin.dashboard'));
    $response->assertForbidden();
});

test('invalid story creation returns validation errors', function () {
    $author = User::factory()->create(['role' => 'author', 'email_verified_at' => now()]);

    $this->actingAs($author);

    $response = $this->post(route('author.stories.store'), [
        'title' => '',
        'content' => '',
        'status' => 'draft',
    ]);

    $response->assertSessionHasErrors(['title', 'content']);
});
