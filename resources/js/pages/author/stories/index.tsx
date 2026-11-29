import { Head, Link, router } from '@inertiajs/react';
import { BookOpen, Pencil, Plus, Trash2 } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { Pagination, type PaginationLinks } from '@/components/pagination';
import { StatusBadge } from '@/components/status-badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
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
    links: PaginationLinks[];
    last_page: number;
};

export default function AuthorStoriesIndex({
    stories: paginator,
}: {
    stories: Paginator<Story>;
}) {
    const destroy = (id: number) => {
        if (!confirm('Delete this story?')) {
            return;
        }
        router.delete(author.stories.destroy.url(id));
    };

    return (
        <>
            <Head title="My Stories" />
            <AppPage>
                <PageHeader
                    eyebrow="Author studio"
                    title="Cerita Saya"
                    description="Kelola draf dan cerita terbit, termasuk bab-bab di dalamnya."
                    icon={BookOpen}
                    actions={
                        <Button asChild>
                            <Link href={author.stories.create.url()}>
                                <Plus className="size-4" /> Cerita baru
                            </Link>
                        </Button>
                    }
                />

                {paginator.data.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="Belum ada cerita"
                        description="Cerita pertamamu bisa dimulai dari sini."
                        action={
                            <Button asChild size="sm">
                                <Link href={author.stories.create.url()}>
                                    <Plus className="size-4" /> Buat cerita
                                </Link>
                            </Button>
                        }
                    />
                ) : (
                    <Card className="border-border/70 p-0 shadow-sm">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-muted/40 hover:bg-muted/40">
                                    <TableHead>Judul</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Diterbitkan</TableHead>
                                    <TableHead className="text-right">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {paginator.data.map((story) => (
                                    <TableRow key={story.id}>
                                        <TableCell>
                                            <Link
                                                href={author.stories.edit.url(
                                                    story,
                                                )}
                                                className="font-medium transition hover:text-role"
                                            >
                                                {story.title}
                                            </Link>
                                            <p className="mt-0.5 text-xs text-muted-foreground">
                                                /{story.slug}
                                            </p>
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={story.status}
                                            />
                                        </TableCell>
                                        <TableCell className="text-xs text-muted-foreground">
                                            {story.published_at
                                                ? new Date(
                                                      story.published_at,
                                                  ).toLocaleDateString()
                                                : '-'}
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    <Link
                                                        href={author.stories.edit.url(
                                                            story,
                                                        )}
                                                    >
                                                        <Pencil className="size-3.5" />{' '}
                                                        Edit
                                                    </Link>
                                                </Button>
                                                <Button
                                                    asChild
                                                    variant="outline"
                                                    size="sm"
                                                >
                                                    <Link
                                                        href={author.stories.chapters.index.url(
                                                            story.id,
                                                        )}
                                                    >
                                                        <BookOpen className="size-3.5" />{' '}
                                                        Bab
                                                    </Link>
                                                </Button>
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-destructive hover:text-destructive"
                                                    onClick={() =>
                                                        destroy(story.id)
                                                    }
                                                >
                                                    <Trash2 className="size-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Card>
                )}

                <Pagination links={paginator.links} />
            </AppPage>
        </>
    );
}
