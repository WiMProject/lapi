import { Head, Link } from '@inertiajs/react';
import stories from '@/routes/stories';

type Story = { id: number; title: string; slug: string };
type Chapter = {
    id: number;
    title: string;
    slug: string;
    content: string;
    position: number;
};

export default function ChapterShow({
    story,
    chapter,
    prev,
    next,
}: {
    story: Story;
    chapter: Chapter;
    prev: Chapter | null;
    next: Chapter | null;
}) {
    return (
        <>
            <Head title={`${chapter.title} - ${story.title}`} />
            <article className="mx-auto w-full max-w-3xl px-4 py-8">
                <Link
                    href={stories.show.url(story.slug)}
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back to story
                </Link>
                <h1 className="mt-4 text-2xl font-bold">{chapter.title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    {story.title} · Chapter {chapter.position}
                </p>
                <div className="prose prose-neutral dark:prose-invert mt-6 max-w-none whitespace-pre-wrap">
                    {chapter.content}
                </div>
                <nav className="mt-8 flex justify-between text-sm">
                    {prev ? (
                        <Link
                            href={`/stories/${story.slug}/chapters/${prev.slug}`}
                            className="hover:underline"
                        >
                            ← {prev.title}
                        </Link>
                    ) : (
                        <span />
                    )}
                    {next ? (
                        <Link
                            href={`/stories/${story.slug}/chapters/${next.slug}`}
                            className="hover:underline"
                        >
                            {next.title} →
                        </Link>
                    ) : null}
                </nav>
            </article>
        </>
    );
}
