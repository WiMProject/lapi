import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, BookOpen, ListOrdered, Plus } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import author from '@/routes/author';

export default function AuthorChaptersIndex({
    story,
    chapters,
}: {
    story: { id: number; title: string };
    chapters: { id: number; title: string; position: number; status: string }[];
}) {
    return (
        <>
            <Head title={`Chapters - ${story.title}`} />
            <AppPage>
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href={author.stories.index.url()}>
                        <ArrowLeft className="size-4" /> Kembali ke cerita
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Author studio"
                    title={`Bab: ${story.title}`}
                    description="Susun dan kelola bab untuk cerita ini."
                    icon={ListOrdered}
                    actions={
                        <Button asChild>
                            <Link
                                href={author.stories.chapters.create.url(
                                    story.id,
                                )}
                            >
                                <Plus className="size-4" /> Bab baru
                            </Link>
                        </Button>
                    }
                />

                {chapters.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="Belum ada bab"
                        description="Tambahkan bab pertama agar pembaca bisa mulai membaca ceritamu."
                        action={
                            <Button asChild size="sm">
                                <Link
                                    href={author.stories.chapters.create.url(
                                        story.id,
                                    )}
                                >
                                    <Plus className="size-4" /> Tambah bab
                                </Link>
                            </Button>
                        }
                    />
                ) : (
                    <Card className="border-border/70 shadow-sm">
                        <CardContent className="divide-y p-0">
                            {chapters.map((chapter) => (
                                <div
                                    key={chapter.id}
                                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4"
                                >
                                    <div className="flex min-w-0 items-center gap-3">
                                        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-role-soft text-xs font-semibold text-role">
                                            {chapter.position}
                                        </span>
                                        <span className="truncate text-sm font-medium">
                                            {chapter.title}
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <StatusBadge status={chapter.status} />
                                        <Button
                                            asChild
                                            variant="outline"
                                            size="sm"
                                        >
                                            <Link
                                                href={author.chapters.edit.url(
                                                    chapter.id,
                                                )}
                                            >
                                                Edit
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </AppPage>
        </>
    );
}
