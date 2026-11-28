import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { Bookmark, BookmarkCheck } from 'lucide-react';
import { useState } from 'react';
import stories from '@/routes/stories';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    content: string;
    cover_image: string | null;
    published_at: string | null;
    category?: { id: number; name: string; slug: string } | null;
    author?: { id: number; name: string } | null;
};

type Comment = {
    id: number;
    body: string;
    user?: { id: number; name: string } | null;
    created_at: string;
};

type Chapter = {
    id: number;
    title: string;
    slug: string;
    position: number;
};

export default function StoryShow({
    story,
    comments,
    chapters,
    bookmarked,
    userRating,
    progress,
    averageRating,
}: {
    story: Story;
    comments: Comment[];
    chapters: Chapter[];
    bookmarked: boolean;
    userRating: number | null;
    progress: {
        chapter?: {
            id: number;
            title: string;
            slug: string;
            position: number;
        } | null;
    } | null;
    averageRating: number | null;
}) {
    const { auth } = usePage<{
        auth: { user: { id: number; name: string } | null };
    }>().props;
    const [fontSize, setFontSize] = useState(18);
    const { data, setData, post, processing, errors, reset } = useForm({
        story_id: story.id,
        body: '',
    });
    const {
        data: ratingData,
        setData: setRatingData,
        post: postRating,
        processing: ratingProcessing,
    } = useForm({
        rating: userRating ?? 5,
    });

    const submitComment = (e: React.FormEvent) => {
        e.preventDefault();
        post('/comments', {
            onSuccess: () => reset('body'),
        });
    };

    const toggleBookmark = () => {
        if (bookmarked) {
            router.delete(`/stories/${story.slug}/bookmarks`);
        } else {
            router.post(`/stories/${story.slug}/bookmarks`);
        }
    };

    const submitRating = (e: React.FormEvent) => {
        e.preventDefault();
        postRating(`/stories/${story.slug}/ratings`);
    };

    const reportStory = () => {
        const reason = prompt('Reason for report?');
        if (!reason) return;
        router.post('/reports', {
            reportable_type: 'story',
            reportable_id: story.id,
            reason,
            description: '',
        });
    };

    return (
        <>
            <Head title={story.title} />
            <article className="mx-auto w-full max-w-3xl px-4 py-8">
                <Link
                    href={stories.index.url()}
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back to stories
                </Link>

                {story.cover_image && (
                    <img
                        src={`/storage/${story.cover_image}`}
                        alt={story.title}
                        className="mt-4 h-64 w-full rounded-lg object-cover"
                    />
                )}

                <div className="mt-6 flex items-start justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold">{story.title}</h1>
                        <div className="mt-2 text-sm text-muted-foreground">
                            {story.author && (
                                <Link
                                    href={`/authors/${story.author.id}`}
                                    className="hover:underline"
                                >
                                    {story.author.name}
                                </Link>
                            )}
                            {story.published_at && (
                                <span>
                                    {' '}
                                    ·{' '}
                                    {new Date(
                                        story.published_at,
                                    ).toLocaleDateString()}
                                </span>
                            )}
                            {story.category && (
                                <span> · {story.category.name}</span>
                            )}
                        </div>
                        {averageRating !== null && (
                            <div className="mt-2 text-sm">
                                Rating: <strong>{averageRating}</strong>/5
                            </div>
                        )}
                    </div>
                    <div className="flex flex-col items-end gap-2">
                        {auth.user && (
                            <button
                                onClick={toggleBookmark}
                                className="text-sm"
                            >
                                {bookmarked ? (
                                    <BookmarkCheck className="h-5 w-5" />
                                ) : (
                                    <Bookmark className="h-5 w-5" />
                                )}
                            </button>
                        )}
                        {auth.user && (
                            <button
                                onClick={reportStory}
                                className="text-xs text-destructive hover:underline"
                            >
                                Report
                            </button>
                        )}
                    </div>
                </div>

                {story.synopsis && (
                    <p className="mt-4 text-lg text-muted-foreground italic">
                        {story.synopsis}
                    </p>
                )}

                {progress?.chapter && (
                    <div className="mt-4 rounded-md border p-3 text-sm">
                        Continue reading: Chapter {progress.chapter.position} -{' '}
                        {progress.chapter.title}
                    </div>
                )}

                {chapters.length > 0 && (
                    <nav className="mt-6 rounded-md border p-4">
                        <h2 className="mb-2 font-semibold">Chapters</h2>
                        <ul className="space-y-1 text-sm">
                            {chapters.map((ch) => (
                                <li key={ch.id}>
                                    <Link
                                        href={`/stories/${story.slug}/chapters/${ch.slug}`}
                                        className="hover:underline"
                                    >
                                        {ch.position}. {ch.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}

                <div className="mt-4 flex items-center gap-2 text-sm">
                    <span>Font size:</span>
                    <button
                        onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                        className="rounded border px-2"
                    >
                        -
                    </button>
                    <span>{fontSize}px</span>
                    <button
                        onClick={() => setFontSize((s) => Math.min(24, s + 2))}
                        className="rounded border px-2"
                    >
                        +
                    </button>
                </div>

                <div
                    className="prose prose-neutral dark:prose-invert mt-8 max-w-none whitespace-pre-wrap"
                    style={{ fontSize }}
                >
                    {story.content}
                </div>

                {auth.user && (
                    <form
                        onSubmit={submitRating}
                        className="mt-8 flex items-center gap-2"
                    >
                        <label className="text-sm">Your rating:</label>
                        <select
                            value={ratingData.rating}
                            onChange={(e) =>
                                setRatingData('rating', Number(e.target.value))
                            }
                            className="rounded-md border border-input bg-background px-2 py-1 text-sm"
                        >
                            {[1, 2, 3, 4, 5].map((n) => (
                                <option key={n} value={n}>
                                    {n}
                                </option>
                            ))}
                        </select>
                        <button
                            type="submit"
                            disabled={ratingProcessing}
                            className="rounded-md bg-primary px-3 py-1 text-sm text-primary-foreground disabled:opacity-50"
                        >
                            Save
                        </button>
                    </form>
                )}

                <section className="mt-12">
                    <h2 className="text-xl font-bold">Comments</h2>

                    {auth.user ? (
                        <form
                            onSubmit={submitComment}
                            className="mt-4 space-y-2"
                        >
                            <textarea
                                value={data.body}
                                onChange={(e) =>
                                    setData('body', e.target.value)
                                }
                                rows={3}
                                placeholder="Write a comment..."
                                className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                            />
                            {errors.body && (
                                <p className="text-xs text-destructive">
                                    {errors.body}
                                </p>
                            )}
                            <button
                                type="submit"
                                disabled={processing}
                                className="rounded-md bg-primary px-3 py-1.5 text-sm text-primary-foreground disabled:opacity-50"
                            >
                                {processing ? 'Posting...' : 'Post comment'}
                            </button>
                        </form>
                    ) : (
                        <p className="mt-4 text-sm text-muted-foreground">
                            <Link href="/login" className="underline">
                                Log in
                            </Link>{' '}
                            to comment.
                        </p>
                    )}

                    <div className="mt-6 space-y-4">
                        {comments.length === 0 ? (
                            <p className="text-sm text-muted-foreground">
                                No comments yet.
                            </p>
                        ) : (
                            comments.map((comment) => (
                                <div
                                    key={comment.id}
                                    className="rounded-md border p-3"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium">
                                            {comment.user?.name ?? 'Unknown'}
                                        </span>
                                        <span className="text-xs text-muted-foreground">
                                            {new Date(
                                                comment.created_at,
                                            ).toLocaleDateString()}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-sm">
                                        {comment.body}
                                    </p>
                                    {auth.user &&
                                        auth.user.id === comment.user?.id && (
                                            <button
                                                onClick={() =>
                                                    router.delete(
                                                        `/comments/${comment.id}`,
                                                    )
                                                }
                                                className="mt-2 text-xs text-destructive hover:underline"
                                            >
                                                Delete
                                            </button>
                                        )}
                                </div>
                            ))
                        )}
                    </div>
                </section>
            </article>
        </>
    );
}
