import { Head, Link } from '@inertiajs/react';
import storyRoutes from '@/routes/stories';

export default function AuthorShow({
    author,
    stories,
}: {
    author: any;
    stories: any;
}) {
    return (
        <>
            <Head title={author.name} />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="text-2xl font-bold">{author.name}</h1>
                {author.bio && (
                    <p className="mt-2 text-muted-foreground">{author.bio}</p>
                )}
                <h2 className="mt-8 mb-4 text-xl font-bold">
                    Published stories
                </h2>
                {stories.data.length === 0 ? (
                    <p className="text-muted-foreground">
                        No published stories.
                    </p>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {stories.data.map((story: any) => (
                            <Link
                                key={story.id}
                                href={storyRoutes.show.url(story.slug)}
                                className="group overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition hover:shadow-md"
                            >
                                {story.cover_image ? (
                                    <img
                                        src={`/storage/${story.cover_image}`}
                                        alt={story.title}
                                        className="h-40 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-40 w-full items-center justify-center bg-muted text-muted-foreground">
                                        No cover
                                    </div>
                                )}
                                <div className="p-4">
                                    <h3 className="line-clamp-2 text-lg font-semibold group-hover:text-primary">
                                        {story.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
}
