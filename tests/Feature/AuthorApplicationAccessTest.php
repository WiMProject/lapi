<?php

use App\Models\User;
use Inertia\Testing\AssertableInertia as Assert;

test('a reader can open the become author application page', function () {
    $reader = User::factory()->create(['role' => 'user']);

    $this->actingAs($reader)
        ->get(route('author.apply.create'))
        ->assertOk()
        ->assertInertia(fn (Assert $page) => $page->component('author/apply'));
});

test('a reader can submit an author application', function () {
    $reader = User::factory()->create(['role' => 'user']);

    $this->actingAs($reader)
        ->post(route('author.apply.store'), [
            'reason' => 'Saya ingin menulis dan membagikan cerita di LAPI.',
        ])
        ->assertRedirect(route('dashboard'));

    $this->assertDatabaseHas('author_applications', [
        'user_id' => $reader->id,
        'status' => 'pending',
    ]);
});

test('a reader cannot access author story management', function () {
    $reader = User::factory()->create(['role' => 'user', 'status' => 'active']);

    $this->actingAs($reader)
        ->get(route('author.stories.index'))
        ->assertForbidden();
});
