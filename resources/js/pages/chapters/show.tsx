import { Head, Link } from '@inertiajs/react';
import {
    ArrowLeft,
    ArrowRight,
    BookOpen,
    ChevronLeft,
    ChevronRight,
} from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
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
    const chapterHref = (slug: string) =>
        `/stories/${story.slug}/chapters/${slug}`;

    return (
        <>
            <Head title={`${chapter.title} - ${story.title}`} />
            <AppPage width="standard">
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href={stories.show.url(story.slug)}>
                        <ArrowLeft className="size-4" /> Kembali ke cerita
                    </Link>
                </Button>

                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div className="flex items-start gap-3">
                        <div className="flex size-11 items-center justify-center rounded-xl bg-role-soft text-role">
                            <BookOpen className="size-5" />
                        </div>
                        <div>
                            <p className="text-[11px] font-semibold tracking-[0.18em] text-role uppercase">
                                Bab {chapter.position}
                            </p>
                            <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                                {chapter.title}
                            </h1>
                            <p className="mt-1 text-sm text-muted-foreground">
                                {story.title}
                            </p>
                        </div>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-role-soft px-3 py-1.5 text-xs font-medium text-role-ink">
                        Sedang membaca
                    </span>
                </div>

                <Card className="border-border/70 shadow-sm">
                    <CardContent className="p-6 sm:p-10">
                        <div className="reading-content text-[1.0625rem] whitespace-pre-wrap">
                            {chapter.content}
                        </div>
                    </CardContent>
                </Card>

                <nav className="mt-6 grid gap-3 sm:grid-cols-2">
                    {prev ? (
                        <Button
                            asChild
                            variant="outline"
                            className="justify-start"
                        >
                            <Link href={chapterHref(prev.slug)}>
                                <ChevronLeft className="size-4" />
                                <span className="truncate">
                                    Bab {prev.position}: {prev.title}
                                </span>
                            </Link>
                        </Button>
                    ) : (
                        <span />
                    )}
                    {next && (
                        <Button asChild className="justify-end sm:col-start-2">
                            <Link href={chapterHref(next.slug)}>
                                <span className="truncate">
                                    Bab {next.position}: {next.title}
                                </span>
                                <ChevronRight className="size-4" />
                            </Link>
                        </Button>
                    )}
                </nav>

                {!next && (
                    <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-dashed py-8 text-center">
                        <ArrowRight className="size-5 text-role" />
                        <p className="text-sm font-medium">Bab terakhir</p>
                        <Button asChild variant="outline" size="sm">
                            <Link href={stories.show.url(story.slug)}>
                                Kembali ke cerita
                            </Link>
                        </Button>
                    </div>
                )}
            </AppPage>
        </>
    );
}
