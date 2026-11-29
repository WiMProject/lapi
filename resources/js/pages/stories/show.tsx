import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import {
    ArrowLeft,
    Bookmark,
    BookmarkCheck,
    CalendarDays,
    ChevronRight,
    Flag,
    List,
    MessageCircle,
    Star,
    Type,
    UserRound,
} from 'lucide-react';
import { useState } from 'react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { EmptyState } from '@/components/empty-state';
import { SectionHeading } from '@/components/section-heading';
import { StatusBadge } from '@/components/status-badge';
import stories from '@/routes/stories';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    content: string;
    cover_image: string | null;
    published_at: string | null;
    category?: { id: number; name: string; slug: string } | null;
    author?: { id: number; name: string } | null;
};

type Comment = {
    id: number;
    body: string;
    user?: { id: number; name: string } | null;
    created_at: string;
};

type Chapter = {
    id: number;
    title: string;
    slug: string;
    position: number;
};

type Props = {
    story: Story;
    comments: Comment[];
    chapters: Chapter[];
    bookmarked: boolean;
    userRating: number | null;
    progress: {
        chapter?: {
            id: number;
            title: string;
            slug: string;
            position: number;
        } | null;
    } | null;
    averageRating: number | null;
};

export default function StoryShow({
    story,
    comments,
    chapters,
    bookmarked,
    userRating,
    progress,
    averageRating,
}: Props) {
    const { auth } = usePage<{
        auth: { user: { id: number; name: string } | null };
    }>().props;
    const [fontSize, setFontSize] = useState(18);
    const { data, setData, post, processing, errors, reset } = useForm({
        story_id: story.id,
        body: '',
    });
    const {
        data: ratingData,
        setData: setRatingData,
        post: postRating,
        processing: ratingProcessing,
    } = useForm({ rating: userRating ?? 5 });

    const submitComment = (e: React.FormEvent) => {
        e.preventDefault();
        post('/comments', { onSuccess: () => reset('body') });
    };

    const toggleBookmark = () => {
        if (bookmarked) {
            router.delete(`/stories/${story.slug}/bookmarks`);
        } else {
            router.post(`/stories/${story.slug}/bookmarks`);
        }
    };

    const submitRating = (e: React.FormEvent) => {
        e.preventDefault();
        postRating(`/stories/${story.slug}/ratings`);
    };

    const reportStory = () => {
        const reason = prompt('Reason for report?');
        if (!reason) {
            return;
        }
        router.post('/reports', {
            reportable_type: 'story',
            reportable_id: story.id,
            reason,
            description: '',
        });
    };

    return (
        <>
            <Head title={story.title} />
            <AppPage width="standard">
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

                <Card className="mb-6 overflow-hidden border-border/70 shadow-sm">
                    <div className="grid gap-0 md:grid-cols-[220px_1fr]">
                        <div className="h-48 overflow-hidden bg-muted md:h-full md:min-h-56">
                            {story.cover_image ? (
                                <img
                                    src={`/storage/${story.cover_image}`}
                                    alt={story.title}
                                    className="size-full object-cover"
                                />
                            ) : (
                                <div className="flex size-full items-center justify-center bg-[linear-gradient(135deg,var(--role-soft),var(--background))] text-role/40">
                                    <List className="size-12" />
                                </div>
                            )}
                        </div>
                        <CardContent className="flex flex-col justify-center p-6">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                {story.category && (
                                    <span className="rounded-full bg-role-soft px-2.5 py-1 font-medium text-role-ink">
                                        {story.category.name}
                                    </span>
                                )}
                                {story.published_at && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <CalendarDays className="size-3.5" />
                                        {new Date(
                                            story.published_at,
                                        ).toLocaleDateString()}
                                    </span>
                                )}
                                {averageRating !== null && (
                                    <span className="inline-flex items-center gap-1.5">
                                        <Star className="size-3.5 fill-amber-400 text-amber-400" />
                                        {averageRating}/5
                                    </span>
                                )}
                            </div>
                            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                                {story.title}
                            </h1>
                            {story.author && (
                                <Link
                                    href={`/authors/${story.author.id}`}
                                    className="mt-3 inline-flex w-fit items-center gap-2 text-sm text-muted-foreground transition hover:text-role"
                                >
                                    <UserRound className="size-4" />
                                    {story.author.name}
                                </Link>
                            )}
                            {story.synopsis && (
                                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground italic">
                                    {story.synopsis}
                                </p>
                            )}
                        </CardContent>
                    </div>
                </Card>

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
                    <div className="min-w-0 space-y-6">
                        {progress?.chapter && (
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-role/25 bg-role-soft/70 px-4 py-3 text-sm">
                                <span>
                                    Lanjutkan dari{' '}
                                    <strong className="font-semibold">
                                        Bab {progress.chapter.position}:{' '}
                                        {progress.chapter.title}
                                    </strong>
                                </span>
                                <Button asChild size="sm" variant="outline">
                                    <Link
                                        href={`/stories/${story.slug}/chapters/${progress.chapter?.slug}`}
                                    >
                                        Lanjut{' '}
                                        <ChevronRight className="size-3.5" />
                                    </Link>
                                </Button>
                            </div>
                        )}

                        <Card className="border-border/70 shadow-sm">
                            <CardContent className="p-6 sm:p-8">
                                <div className="mb-6 flex items-center gap-3 border-b pb-4">
                                    <div className="flex size-8 items-center justify-center rounded-lg bg-role-soft text-role">
                                        <Type className="size-4" />
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                        <span>Ukuran teks</span>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            className="size-7"
                                            onClick={() =>
                                                setFontSize((size) =>
                                                    Math.max(14, size - 2),
                                                )
                                            }
                                        >
                                            -
                                        </Button>
                                        <span className="w-10 text-center font-medium text-foreground tabular-nums">
                                            {fontSize}px
                                        </span>
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="icon"
                                            className="size-7"
                                            onClick={() =>
                                                setFontSize((size) =>
                                                    Math.min(24, size + 2),
                                                )
                                            }
                                        >
                                            +
                                        </Button>
                                    </div>
                                </div>
                                <div
                                    className="reading-content whitespace-pre-wrap"
                                    style={{ fontSize }}
                                >
                                    {story.content}
                                </div>
                            </CardContent>
                        </Card>

                        {auth.user && (
                            <Card className="border-border/70 shadow-sm">
                                <CardContent className="p-6">
                                    <form
                                        onSubmit={submitRating}
                                        className="flex flex-wrap items-center gap-3"
                                    >
                                        <div className="flex items-center gap-2 text-sm font-medium">
                                            <Star className="size-4 text-amber-500" />
                                            Beri rating
                                        </div>
                                        <select
                                            value={ratingData.rating}
                                            onChange={(e) =>
                                                setRatingData(
                                                    'rating',
                                                    Number(e.target.value),
                                                )
                                            }
                                            className="h-9 rounded-md border border-input bg-background px-3 text-sm"
                                        >
                                            {[1, 2, 3, 4, 5].map((n) => (
                                                <option key={n} value={n}>
                                                    {n} bintang
                                                </option>
                                            ))}
                                        </select>
                                        <Button
                                            type="submit"
                                            size="sm"
                                            disabled={ratingProcessing}
                                        >
                                            Simpan
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>
                        )}

                        <section>
                            <SectionHeading
                                title="Komentar"
                                description={`${comments.length} komentar dari pembaca`}
                                icon={MessageCircle}
                            />

                            {auth.user ? (
                                <form
                                    onSubmit={submitComment}
                                    className="mb-5 space-y-2"
                                >
                                    <Textarea
                                        value={data.body}
                                        onChange={(e) =>
                                            setData('body', e.target.value)
                                        }
                                        rows={3}
                                        placeholder="Tulis komentarmu..."
                                    />
                                    {errors.body && (
                                        <p className="text-xs text-destructive">
                                            {errors.body}
                                        </p>
                                    )}
                                    <Button
                                        type="submit"
                                        size="sm"
                                        disabled={processing}
                                    >
                                        {processing
                                            ? 'Mengirim...'
                                            : 'Kirim komentar'}
                                    </Button>
                                </form>
                            ) : (
                                <p className="mb-5 text-sm text-muted-foreground">
                                    <Link
                                        href="/login"
                                        className="font-medium text-role hover:underline"
                                    >
                                        Masuk
                                    </Link>{' '}
                                    untuk ikut berkomentar.
                                </p>
                            )}

                            {comments.length === 0 ? (
                                <EmptyState
                                    icon={MessageCircle}
                                    title="Belum ada komentar"
                                    description="Jadi yang pertama memberi tanggapan untuk cerita ini."
                                />
                            ) : (
                                <div className="space-y-3">
                                    {comments.map((comment) => (
                                        <Card
                                            key={comment.id}
                                            className="border-border/70 shadow-sm"
                                        >
                                            <CardContent className="p-4">
                                                <div className="flex items-center justify-between">
                                                    <span className="text-sm font-semibold">
                                                        {comment.user?.name ??
                                                            'Unknown'}
                                                    </span>
                                                    <span className="text-xs text-muted-foreground">
                                                        {new Date(
                                                            comment.created_at,
                                                        ).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <p className="mt-2 text-sm leading-relaxed">
                                                    {comment.body}
                                                </p>
                                                {auth.user &&
                                                    auth.user.id ===
                                                        comment.user?.id && (
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                router.delete(
                                                                    `/comments/${comment.id}`,
                                                                )
                                                            }
                                                            className="mt-3 text-xs font-medium text-destructive hover:underline"
                                                        >
                                                            Hapus
                                                        </button>
                                                    )}
                                            </CardContent>
                                        </Card>
                                    ))}
                                </div>
                            )}
                        </section>
                    </div>

                    <aside className="space-y-4 lg:sticky lg:top-6 lg:self-start">
                        <Card className="border-border/70 shadow-sm">
                            <CardContent className="space-y-2 p-4">
                                {auth.user && (
                                    <Button
                                        type="button"
                                        variant={
                                            bookmarked ? 'default' : 'outline'
                                        }
                                        className="w-full justify-start"
                                        onClick={toggleBookmark}
                                    >
                                        {bookmarked ? (
                                            <BookmarkCheck className="size-4" />
                                        ) : (
                                            <Bookmark className="size-4" />
                                        )}
                                        {bookmarked
                                            ? 'Tersimpan'
                                            : 'Simpan cerita'}
                                    </Button>
                                )}
                                {auth.user && (
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        className="w-full justify-start text-destructive hover:text-destructive"
                                        onClick={reportStory}
                                    >
                                        <Flag className="size-4" /> Laporkan
                                        cerita
                                    </Button>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="border-border/70 shadow-sm">
                            <CardContent className="p-4">
                                <div className="mb-3 flex items-center justify-between">
                                    <h2 className="flex items-center gap-2 text-sm font-semibold">
                                        <List className="size-4 text-role" />{' '}
                                        Daftar bab
                                    </h2>
                                    <StatusBadge
                                        status={
                                            story.published_at
                                                ? 'published'
                                                : 'draft'
                                        }
                                    />
                                </div>
                                {chapters.length === 0 ? (
                                    <p className="text-xs text-muted-foreground">
                                        Belum ada bab untuk cerita ini.
                                    </p>
                                ) : (
                                    <ul className="space-y-1">
                                        {chapters.map((chapter) => (
                                            <li key={chapter.id}>
                                                <Link
                                                    href={`/stories/${story.slug}/chapters/${chapter.slug}`}
                                                    className="group flex items-center justify-between gap-2 rounded-lg px-2 py-2 text-sm transition hover:bg-role-soft hover:text-role-ink"
                                                >
                                                    <span className="truncate">
                                                        {chapter.position}.{' '}
                                                        {chapter.title}
                                                    </span>
                                                    <ChevronRight className="size-3.5 shrink-0 text-muted-foreground group-hover:text-role" />
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </CardContent>
                        </Card>
                    </aside>
                </div>
            </AppPage>
        </>
    );
}
