import { Head, Link, router, usePage } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import stories from '@/routes/stories';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    cover_image: string | null;
    published_at: string | null;
    category?: { id: number; name: string; slug: string } | null;
    author?: { id: number; name: string } | null;
};

type Category = { id: number; name: string; slug: string };

type Paginator<T> = {
    data: T[];
    links: { url: string | null; label: string; active: boolean }[];
    current_page: number;
    last_page: number;
};

export default function StoriesIndex() {
    const {
        stories: paginator,
        filters,
        categories,
    } = usePage<{
        stories: Paginator<Story>;
        filters: { q?: string; category?: string };
        categories: Category[];
    }>().props;

    const [q, setQ] = useState(filters?.q ?? '');

    const submitSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.get(
            stories.index.url(),
            { q, category: filters?.category },
            { preserveState: true, replace: true },
        );
    };

    const changeCategory = (slug: string) => {
        router.get(
            stories.index.url(),
            { q: filters?.q, category: slug },
            { preserveState: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Stories" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <h1 className="text-2xl font-bold">Stories</h1>
                    <form onSubmit={submitSearch} className="flex gap-2">
                        <input
                            type="text"
                            value={q}
                            onChange={(e) => setQ(e.target.value)}
                            placeholder="Search stories..."
                            className="rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        <button
                            type="submit"
                            className="inline-flex items-center gap-1 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
                        >
                            <Search className="h-4 w-4" />
                            Search
                        </button>
                    </form>
                </div>

                {categories && categories.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-2">
                        <button
                            onClick={() => changeCategory('')}
                            className={`rounded-full border px-3 py-1 text-sm ${!filters?.category ? 'bg-primary text-primary-foreground' : ''}`}
                        >
                            All
                        </button>
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => changeCategory(cat.slug)}
                                className={`rounded-full border px-3 py-1 text-sm ${filters?.category === cat.slug ? 'bg-primary text-primary-foreground' : ''}`}
                            >
                                {cat.name}
                            </button>
                        ))}
                    </div>
                )}

                {paginator.data.length === 0 ? (
                    <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
                        No stories found.
                    </div>
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {paginator.data.map((story) => (
                            <Link
                                key={story.id}
                                href={stories.show.url(story.slug)}
                                className="group overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition hover:shadow-md"
                            >
                                {story.cover_image ? (
                                    <img
                                        src={`/storage/${story.cover_image}`}
                                        alt={story.title}
                                        className="h-48 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-48 w-full items-center justify-center bg-muted text-muted-foreground">
                                        No cover
                                    </div>
                                )}
                                <div className="p-4">
                                    {story.category && (
                                        <span className="mb-2 inline-block rounded-full bg-muted px-2 py-0.5 text-xs">
                                            {story.category.name}
                                        </span>
                                    )}
                                    <h2 className="line-clamp-2 text-lg font-semibold group-hover:text-primary">
                                        {story.title}
                                    </h2>
                                    {story.synopsis && (
                                        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">
                                            {story.synopsis}
                                        </p>
                                    )}
                                    <div className="mt-3 text-xs text-muted-foreground">
                                        {story.author?.name ?? 'Unknown'}{' '}
                                        {story.published_at && (
                                            <span>
                                                ·{' '}
                                                {new Date(
                                                    story.published_at,
                                                ).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}

                {paginator.last_page > 1 && (
                    <nav className="mt-8 flex flex-wrap justify-center gap-2">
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
