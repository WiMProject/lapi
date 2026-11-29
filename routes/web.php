<?php

use App\Http\Controllers\Admin\AuthorApplicationController as AdminAuthorApplicationController;
use App\Http\Controllers\Admin\CategoryController as AdminCategoryController;
use App\Http\Controllers\Admin\CommentController as AdminCommentController;
use App\Http\Controllers\Admin\DashboardController as AdminDashboardController;
use App\Http\Controllers\Admin\ReportController as AdminReportController;
use App\Http\Controllers\Admin\StoryController as AdminStoryController;
use App\Http\Controllers\Admin\UserController as AdminUserController;
use App\Http\Controllers\Author\ChapterController as AuthorChapterController;
use App\Http\Controllers\Author\StoryController as AuthorStoryController;
use App\Http\Controllers\AuthorApplicationController;
use App\Http\Controllers\AuthorProfileController;
use App\Http\Controllers\BookmarkController;
use App\Http\Controllers\ChapterController;
use App\Http\Controllers\CommentController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\HomeController;
use App\Http\Controllers\RatingController;
use App\Http\Controllers\ReportController;
use App\Http\Controllers\StoryController;
use Illuminate\Support\Facades\Route;

Route::get('/', [HomeController::class, 'index'])->name('home');

Route::get('/stories', [StoryController::class, 'index'])->name('stories.index');
Route::get('/stories/{slug}', [StoryController::class, 'show'])->name('stories.show');
Route::get('/stories/{story}/chapters/{chapter}', [ChapterController::class, 'show'])->name('chapters.show');
Route::get('/authors/{user}', [AuthorProfileController::class, 'show'])->name('authors.show');

Route::post('/stories/{story}/comments', [CommentController::class, 'store'])->name('comments.store')->middleware('auth');
Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comments.destroy')->middleware('auth');

Route::post('/stories/{story}/bookmarks', [BookmarkController::class, 'store'])->name('bookmarks.store')->middleware('auth');
Route::delete('/stories/{story}/bookmarks', [BookmarkController::class, 'destroy'])->name('bookmarks.destroy')->middleware('auth');
Route::get('/bookmarks', [BookmarkController::class, 'index'])->name('bookmarks.index')->middleware('auth');

Route::post('/stories/{story}/ratings', [RatingController::class, 'store'])->name('ratings.store')->middleware('auth');

Route::post('/reports', [ReportController::class, 'store'])->name('reports.store')->middleware('auth');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('dashboard', [DashboardController::class, 'index'])->name('dashboard');

    Route::prefix('author')->name('author.')->group(function () {
        // Pengajuan penulis harus bisa diakses pembaca biasa, jadi di luar middleware 'author'.
        Route::get('apply', [AuthorApplicationController::class, 'create'])->name('apply.create');
        Route::post('apply', [AuthorApplicationController::class, 'store'])->name('apply.store');

        Route::middleware('author')->group(function () {
            Route::resource('stories', AuthorStoryController::class);
            Route::resource('stories.chapters', AuthorChapterController::class)->shallow();
        });
    });

    Route::prefix('admin')->name('admin.')->middleware('admin')->group(function () {
        Route::get('dashboard', [AdminDashboardController::class, 'index'])->name('dashboard');
        Route::resource('stories', AdminStoryController::class);
        Route::post('stories/{story}/restore', [AdminStoryController::class, 'restore'])->name('stories.restore');
        Route::resource('categories', AdminCategoryController::class)->only(['index', 'store', 'update', 'destroy']);
        Route::resource('users', AdminUserController::class)->only(['index', 'update', 'destroy']);
        Route::resource('comments', AdminCommentController::class)->only(['index', 'update', 'destroy']);
        Route::post('comments/{comment}/restore', [AdminCommentController::class, 'restore'])->name('comments.restore');
        Route::resource('reports', AdminReportController::class)->only(['index', 'update']);
        Route::resource('author-applications', AdminAuthorApplicationController::class)->only(['index', 'update']);
    });
});

require __DIR__.'/settings.php';
