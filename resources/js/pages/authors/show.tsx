import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, BookOpen, PenLine } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { Pagination, type PaginationLinks } from '@/components/pagination';
import { StoryCard, type StoryCardData } from '@/components/story-card';
import stories from '@/routes/stories';

export default function AuthorShow({
    author,
    stories: publishedStories,
}: {
    author: { id: number; name: string; bio?: string | null };
    stories: { data: StoryCardData[]; links: PaginationLinks[] };
}) {
    return (
        <>
            <Head title={author.name} />
            <AppPage>
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href={stories.index.url()}>
                        <ArrowLeft className="size-4" /> Kembali ke cerita
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Profil penulis"
                    title={author.name}
                    description={
                        author.bio ??
                        'Penulis di LAPI yang sedang berbagi cerita.'
                    }
                    icon={PenLine}
                    actions={
                        <span className="inline-flex items-center gap-2 rounded-full bg-role-soft px-3 py-1.5 text-xs font-medium text-role-ink">
                            <BookOpen className="size-3.5" />
                            {publishedStories.data.length} cerita
                        </span>
                    }
                />

                {publishedStories.data.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="Belum ada cerita terbit"
                        description="Penulis ini belum mempublikasikan cerita apa pun."
                    />
                ) : (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {publishedStories.data.map((story) => (
                            <StoryCard key={story.id} story={story} />
                        ))}
                    </div>
                )}

                <Pagination links={publishedStories.links} />
            </AppPage>
        </>
    );
}
