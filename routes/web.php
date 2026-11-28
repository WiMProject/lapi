<?php

use App\Http\Controllers\Admin\AuthorApplicationController as AdminAuthorApplicationController;
use App\Http\Controllers\Admin\ReportController as AdminReportController;
use App\Http\Controllers\Admin\StoryController as AdminStoryController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Author\StoryController as AuthorStoryController;
use App\Http\Controllers\AuthorApplicationController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\StoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/stories', [StoryController::class, 'index'])->name('stories.index');
Route::get('/stories/{slug}', [StoryController::class, 'show'])->name('stories.show');

Route::post('/stories/{story}/comments', [CommentController::class, 'store'])->name('comments.store')->middleware('auth');
Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy')->middleware('auth');

Route::post('/reports', [ReportController::class, 'store'])->name('reports.store')->middleware('auth');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');

    Route::prefix('author')->name('author.')->middleware('author')->group(function () {
        Route::resource('stories', AuthorStoryController::class);
        Route::get('apply', [AuthorApplicationController::class, 'create'])->name('apply.create');
        Route::post('apply', [AuthorApplicationController::class, 'store'])->name('apply.store');
    });

    Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
        Route::resource('stories', AdminStoryController::class);
        Route::resource('users', AdminUserController::class)->only(['index', 'update', 'destroy']);
        Route::resource('reports', AdminReportController::class)->only(['index', 'update']);
        Route::resource('author-applications', AdminAuthorApplicationController::class)->only(['index', 'update']);
    });
});

require __DIR__.'/settings.php';
