import { Head, Link } from '@inertiajs/react';
import { Bookmark, Library } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { Pagination, type PaginationLinks } from '@/components/pagination';
import { StoryCard, type StoryCardData } from '@/components/story-card';
import stories from '@/routes/stories';

type BookmarkItem = {
    id: number;
    story: StoryCardData;
};

type Paginator<T> = {
    data: T[];
    links: PaginationLinks[];
    last_page: number;
    total?: number;
};

export default function BookmarksIndex({
    bookmarks,
}: {
    bookmarks: Paginator<BookmarkItem>;
}) {
    return (
        <>
            <Head title="Bookmarks" />
            <AppPage>
                <PageHeader
                    eyebrow="Koleksi pribadi"
                    title="Bookmark Saya"
                    description="Cerita yang kamu simpan untuk dibaca lagi nanti."
                    icon={Bookmark}
                    actions={
                        <Button asChild variant="outline">
                            <Link href={stories.index.url()}>
                                <Library className="size-4" /> Cari cerita
                            </Link>
                        </Button>
                    }
                />

                {bookmarks.data.length === 0 ? (
                    <EmptyState
                        icon={Bookmark}
                        title="Belum ada cerita tersimpan"
                        description="Tekan tombol simpan pada halaman cerita untuk menambahkannya ke sini."
                        action={
                            <Button asChild size="sm">
                                <Link href={stories.index.url()}>
                                    Jelajahi cerita
                                </Link>
                            </Button>
                        }
                    />
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {bookmarks.data.map((item) => (
                            <StoryCard key={item.id} story={item.story} />
                        ))}
                    </div>
                )}

                <Pagination links={bookmarks.links} />
            </AppPage>
        </>
    );
}
