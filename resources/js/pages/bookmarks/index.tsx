import { Head, Link } from '@inertiajs/react';
import stories from '@/routes/stories';

export default function BookmarksIndex({ bookmarks }: { bookmarks: any }) {
    return (
        <>
            <Head title="Bookmarks" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">My Bookmarks</h1>
                {bookmarks.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
                        No bookmarks yet.
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {bookmarks.data.map((bm: any) => (
                            <Link
                                key={bm.id}
                                href={stories.show.url(bm.story.slug)}
                                className="group overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition hover:shadow-md"
                            >
                                {bm.story.cover_image ? (
                                    <img
                                        src={`/storage/${bm.story.cover_image}`}
                                        alt={bm.story.title}
                                        className="h-40 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-40 w-full items-center justify-center bg-muted text-muted-foreground">
                                        No cover
                                    </div>
                                )}
                                <div className="p-4">
                                    <h2 className="line-clamp-2 text-lg font-semibold group-hover:text-primary">
                                        {bm.story.title}
                                    </h2>
                                    <p className="mt-2 text-xs text-muted-foreground">
                                        {bm.story.author?.name ?? 'Unknown'}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
