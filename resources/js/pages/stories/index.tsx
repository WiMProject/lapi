import { Head, router, usePage } from '@inertiajs/react';
import { Library, Search, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import { Pagination, type PaginationLinks } from '@/components/pagination';
import { StoryCard, type StoryCardData } from '@/components/story-card';
import { cn } from '@/lib/utils';
import stories from '@/routes/stories';

type Category = { id: number; name: string; slug: string };

type Paginator<T> = {
    data: T[];
    links: PaginationLinks[];
    current_page: number;
    last_page: number;
    total?: number;
};

export default function StoriesIndex() {
    const {
        stories: paginator,
        filters,
        categories,
    } = usePage<{
        stories: Paginator<StoryCardData>;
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
            <AppPage>
                <PageHeader
                    eyebrow="Perpustakaan LAPI"
                    title="Jelajahi Cerita"
                    description="Temukan cerita baru dari berbagai genre, lalu simpan yang paling kamu suka."
                    icon={Library}
                    actions={
                        <span className="inline-flex items-center gap-2 rounded-full bg-role-soft px-3 py-1.5 text-xs font-medium whitespace-nowrap text-role-ink">
                            <Sparkles className="size-3.5" />
                            {paginator.total ?? paginator.data.length} cerita
                        </span>
                    }
                />

                <div className="mb-6 flex flex-col gap-4">
                    <form
                        onSubmit={submitSearch}
                        className="flex w-full gap-2 sm:max-w-md"
                    >
                        <div className="relative flex-1">
                            <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
                            <Input
                                value={q}
                                onChange={(e) => setQ(e.target.value)}
                                placeholder="Cari judul atau penulis..."
                                className="pl-9"
                                aria-label="Cari cerita"
                            />
                        </div>
                        <Button type="submit">Cari</Button>
                    </form>

                    {categories && categories.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                            <button
                                type="button"
                                onClick={() => changeCategory('')}
                                className={cn(
                                    'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                                    !filters?.category
                                        ? 'border-role bg-role text-primary-foreground'
                                        : 'bg-card hover:border-role/40 hover:bg-role-soft',
                                )}
                            >
                                Semua
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => changeCategory(cat.slug)}
                                    className={cn(
                                        'rounded-full border px-3 py-1.5 text-xs font-medium transition',
                                        filters?.category === cat.slug
                                            ? 'border-role bg-role text-primary-foreground'
                                            : 'bg-card hover:border-role/40 hover:bg-role-soft',
                                    )}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {paginator.data.length === 0 ? (
                    <EmptyState
                        icon={Library}
                        title="Cerita tidak ditemukan"
                        description="Coba kata kunci lain atau pilih kategori yang berbeda."
                    />
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {paginator.data.map((story) => (
                            <StoryCard key={story.id} story={story} />
                        ))}
                    </div>
                )}

                <Pagination links={paginator.links} />
            </AppPage>
        </>
    );
}
