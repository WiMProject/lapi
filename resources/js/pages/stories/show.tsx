import { Head, Link } from '@inertiajs/react';
import stories from '@/routes/stories';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    content: string;
    cover_image: string | null;
    published_at: string | null;
    author?: { id: number; name: string } | null;
};

export default function StoryShow({ story }: { story: Story }) {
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

                <h1 className="mt-6 text-3xl font-bold">{story.title}</h1>
                <div className="mt-2 text-sm text-muted-foreground">
                    {story.author?.name ?? 'Unknown'}
                    {story.published_at && (
                        <span>
                            {' '}
                            ·{' '}
                            {new Date(story.published_at).toLocaleDateString()}
                        </span>
                    )}
                </div>

                {story.synopsis && (
                    <p className="mt-4 text-lg text-muted-foreground italic">
                        {story.synopsis}
                    </p>
                )}

                <div className="prose prose-neutral dark:prose-invert mt-8 max-w-none whitespace-pre-wrap">
                    {story.content}
                </div>
            </article>
        </>
    );
}
