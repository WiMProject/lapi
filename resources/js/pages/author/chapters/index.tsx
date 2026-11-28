import { Head, Link } from '@inertiajs/react';
import author from '@/routes/author';

export default function AuthorChaptersIndex({
    story,
    chapters,
}: {
    story: any;
    chapters: any[];
}) {
    return (
        <>
            <Head title={`Chapters - ${story.title}`} />
            <div className="mx-auto w-full max-w-4xl px-4 py-8">
                <Link
                    href={author.stories.index.url()}
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back to stories
                </Link>
                <div className="mt-4 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Chapters: {story.title}
                    </h1>
                    <Link
                        href={author.stories.chapters.create.url(story.id)}
                        className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
                    >
                        New Chapter
                    </Link>
                </div>
                <ul className="mt-6 space-y-2">
                    {chapters.map((ch: any) => (
                        <li
                            key={ch.id}
                            className="flex items-center justify-between rounded-md border p-3"
                        >
                            <span>
                                {ch.position}. {ch.title} ({ch.status})
                            </span>
                            <div className="flex gap-2">
                                <Link
                                    href={author.chapters.edit.url(ch.id)}
                                    className="text-xs hover:underline"
                                >
                                    Edit
                                </Link>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
