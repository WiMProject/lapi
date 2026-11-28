import { Head, Link, router } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import author from '@/routes/author';

type Story = {
    id: number;
    title: string;
    slug: string;
    status: string;
    published_at: string | null;
    author?: { id: number; name: string } | null;
};

type Paginator<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    last_page: number;
};

export default function AdminStoriesIndex({
    stories: paginator,
}: {
    stories: Paginator<Story>;
}) {
    const destroy = (id: number) => {
        if (!confirm('Delete this story?')) return;
        router.delete(author.stories.destroy.url(id));
    };

    return (
        <>
            <Head title="Manage Stories" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Manage Stories</h1>
                    <Link
                        href={author.stories.create.url()}
                        className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
                    >
                        <Plus className="h-4 w-4" /> New Story
                    </Link>
                </div>

                {paginator.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
                        No stories yet.
                    </div>
                ) : (
                    <div className="overflow-x-auto rounded-lg border">
                        <table className="w-full text-sm">
                            <thead className="bg-muted/50">
                                <tr>
                                    <th className="px-4 py-3 text-left">
                                        Title
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Status
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Author
                                    </th>
                                    <th className="px-4 py-3 text-left">
                                        Published
                                    </th>
                                    <th className="px-4 py-3 text-right">
                                        Actions
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {paginator.data.map((story) => (
                                    <tr key={story.id} className="border-t">
                                        <td className="px-4 py-3 font-medium">
                                            {story.title}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span
                                                className={`rounded-full px-2 py-0.5 text-xs ${
                                                    story.status === 'published'
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                            >
                                                {story.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3">
                                            {story.author?.name ?? '-'}
                                        </td>
                                        <td className="px-4 py-3">
                                            {story.published_at
                                                ? new Date(
                                                      story.published_at,
                                                  ).toLocaleDateString()
                                                : '-'}
                                        </td>
                                        <td className="px-4 py-3 text-right">
                                            <div className="flex justify-end gap-2">
                                                <Link
                                                    href={author.stories.edit.url(
                                                        story,
                                                    )}
                                                    className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs"
                                                >
                                                    <Pencil className="h-3 w-3" />{' '}
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() =>
                                                        destroy(story.id)
                                                    }
                                                    className="inline-flex items-center gap-1 rounded-md border border-destructive px-2 py-1 text-xs text-destructive"
                                                >
                                                    <Trash2 className="h-3 w-3" />{' '}
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {paginator.last_page > 1 && (
                    <nav className="mt-6 flex flex-wrap justify-center gap-2">
                        {paginator.links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.url ?? '#'}
                                className={`rounded-md border px-3 py-1 text-sm ${
                                    link.active
                                        ? 'bg-primary text-primary-foreground'
                                        : 'bg-background'
                                } ${!link.url ? 'pointer-events-none opacity-50' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </nav>
                )}
            </div>
        </>
    );
}
