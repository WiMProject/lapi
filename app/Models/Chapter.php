<?php

namespace App\Models;

use Carbon\CarbonImmutable;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

/**
 * @property int $id
 * @property int $story_id
 * @property string $title
 * @property string $slug
 * @property string $content
 * @property int $position
 * @property string $status
 * @property CarbonImmutable|null $published_at
 * @property CarbonImmutable|null $deleted_at
 */
#[Fillable(['story_id', 'title', 'slug', 'content', 'position', 'status', 'published_at'])]
class Chapter extends Model
{
    use SoftDeletes;

    protected function casts(): array
    {
        return [
            'published_at' => 'immutable_datetime',
        ];
    }

    /**
     * @return BelongsTo<Story, $this>
     */
    public function story(): BelongsTo
    {
        return $this->belongsTo(Story::class);
    }

    public function isPublished(): bool
    {
        return $this->status === 'published'
            && $this->published_at !== null
            && $this->published_at->isPast();
    }
}
