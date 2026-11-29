import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Bookmark,
    BookOpen,
    Compass,
    PenLine,
    Sparkles,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { HeroHighlight } from '@/components/ui/hero-highlight';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import { StoryCard, type StoryCardData } from '@/components/story-card';
import { home } from '@/routes';
import stories from '@/routes/stories';

export default function Welcome() {
    const { auth, featuredStories } = usePage<{
        auth: { user: { name: string; role?: string } | null };
        featuredStories: StoryCardData[];
    }>().props;

    const steps = [
        {
            title: 'Jelajahi cerita',
            description: 'Cari berdasarkan kategori atau kata kunci favoritmu.',
            icon: Compass,
        },
        {
            title: 'Simpan yang disukai',
            description: 'Simpan cerita dan lanjutkan membaca kapan saja.',
            icon: Bookmark,
        },
        {
            title: 'Tulis karyamu',
            description:
                'Ajukan diri sebagai penulis dan terbitkan cerita sendiri.',
            icon: PenLine,
        },
    ];

    return (
        <>
            <Head title="LAPI - Baca Cerita Online" />
            <div className="min-h-screen bg-background text-foreground">
                <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
                        <Link href={home()} className="flex items-center gap-2">
                            <span className="flex size-9 items-center justify-center rounded-xl bg-role text-primary-foreground">
                                <BookOpen className="size-5" />
                            </span>
                            <span className="text-lg font-bold tracking-tight">
                                LAPI
                            </span>
                        </Link>
                        <nav className="flex items-center gap-2 text-sm sm:gap-4">
                            <Link
                                href={stories.index()}
                                className="hidden font-medium text-muted-foreground transition hover:text-foreground sm:inline"
                            >
                                Cerita
                            </Link>
                            {auth.user ? (
                                <Button asChild size="sm">
                                    <Link href="/dashboard">Dashboard</Link>
                                </Button>
                            ) : (
                                <>
                                    <Button asChild variant="ghost" size="sm">
                                        <Link href="/login">Masuk</Link>
                                    </Button>
                                    <Button asChild size="sm">
                                        <Link href="/register">Daftar</Link>
                                    </Button>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <HeroHighlight containerClassName="min-h-[62vh]">
                    <div className="relative mx-auto max-w-4xl px-4 text-center">
                        <div className="relative mx-auto mb-6 inline-flex items-center gap-2 rounded-full border bg-card/80 px-3 py-1.5 text-xs font-medium text-role-ink shadow-sm backdrop-blur">
                            <Sparkles className="size-3.5 text-role" />
                            Perpustakaan cerita digitalmu
                        </div>
                        <h1 className="relative text-4xl font-bold tracking-tight text-balance sm:text-6xl">
                            Cerita yang menyenangkan,{' '}
                            <span className="text-role">di mana saja</span>
                        </h1>
                        <TextGenerateEffect
                            words="Temukan, baca, dan kelola cerita favoritmu di LAPI."
                            className="relative mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg"
                        />
                        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
                            <Button asChild size="lg">
                                <Link href={stories.index()}>
                                    Jelajahi cerita{' '}
                                    <ArrowRight className="size-4" />
                                </Link>
                            </Button>
                            {!auth.user && (
                                <Button asChild size="lg" variant="outline">
                                    <Link href="/register">Mulai gratis</Link>
                                </Button>
                            )}
                        </div>
                    </div>
                </HeroHighlight>

                <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
                        <div>
                            <p className="text-[11px] font-semibold tracking-[0.18em] text-role uppercase">
                                Rekomendasi
                            </p>
                            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                                Cerita terbaru
                            </h2>
                        </div>
                        <Button asChild variant="outline" size="sm">
                            <Link href={stories.index()}>
                                Lihat semua <ArrowRight className="size-3.5" />
                            </Link>
                        </Button>
                    </div>

                    {featuredStories.length === 0 ? (
                        <div className="rounded-xl border border-dashed p-12 text-center text-sm text-muted-foreground">
                            Belum ada cerita yang dipublikasikan.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredStories.map((story) => (
                                <StoryCard key={story.id} story={story} />
                            ))}
                        </div>
                    )}
                </section>

                <section className="border-y bg-muted/30">
                    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                        <p className="text-center text-[11px] font-semibold tracking-[0.18em] text-role uppercase">
                            Cara kerja
                        </p>
                        <h2 className="mt-2 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
                            Tiga langkah untuk mulai membaca
                        </h2>
                        <div className="mt-10 grid gap-6 md:grid-cols-3">
                            {steps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <Card
                                        key={step.title}
                                        className="border-border/70 shadow-sm"
                                    >
                                        <CardContent className="p-6">
                                            <div className="flex items-center justify-between">
                                                <span className="flex size-11 items-center justify-center rounded-xl bg-role-soft text-role">
                                                    <Icon className="size-5" />
                                                </span>
                                                <span className="text-3xl font-bold text-role/15">
                                                    0{index + 1}
                                                </span>
                                            </div>
                                            <h3 className="mt-5 font-semibold">
                                                {step.title}
                                            </h3>
                                            <p className="mt-2 text-sm text-muted-foreground">
                                                {step.description}
                                            </p>
                                        </CardContent>
                                    </Card>
                                );
                            })}
                        </div>
                    </div>
                </section>

                {!auth.user && (
                    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
                        <Card className="overflow-hidden border-0 bg-[linear-gradient(120deg,var(--role-soft),var(--card))] shadow-sm">
                            <CardContent className="flex flex-wrap items-center justify-between gap-6 p-8">
                                <div>
                                    <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
                                        Siap menemukan cerita barumu?
                                    </h2>
                                    <p className="mt-2 text-sm text-muted-foreground">
                                        Bergabung untuk menyimpan cerita dan
                                        mengikuti progres membaca.
                                    </p>
                                </div>
                                <Button asChild size="lg">
                                    <Link href="/register">
                                        Buat akun gratis
                                    </Link>
                                </Button>
                            </CardContent>
                        </Card>
                    </section>
                )}

                <footer className="border-t py-8 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} LAPI. Baca cerita online, kapan
                    saja.
                </footer>
            </div>
        </>
    );
}
