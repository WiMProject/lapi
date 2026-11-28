import { Head, Link, usePage } from '@inertiajs/react';
import { HeroHighlight } from '@/components/ui/hero-highlight';
import { TextGenerateEffect } from '@/components/ui/text-generate-effect';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import stories from '@/routes/stories';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    cover_image: string | null;
    author?: { id: number; name: string } | null;
};

export default function Welcome() {
    const { auth, featuredStories } = usePage<{
        auth: { user: { name: string; role?: string } | null };
        featuredStories: Story[];
    }>().props;

    return (
        <>
            <Head title="LAPI - Baca Cerita Online" />
            <div className="min-h-screen bg-background text-foreground">
                <header className="border-b">
                    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                        <Link href="/" className="text-lg font-bold">
                            LAPI
                        </Link>
                        <nav className="flex items-center gap-3 text-sm">
                            <Link
                                href={stories.index()}
                                className="hover:underline"
                            >
                                Stories
                            </Link>
                            {auth.user ? (
                                <Link
                                    href="/dashboard"
                                    className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href="/login"
                                        className="hover:underline"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <HeroHighlight containerClassName="min-h-[60vh]">
                    <div className="relative mx-auto max-w-4xl px-4 text-center">
                        <h1 className="relative text-4xl font-bold tracking-tight sm:text-6xl">
                            Baca Cerita Online
                        </h1>
                        <TextGenerateEffect
                            words="Temukan, baca, dan kelola cerita favoritmu di LAPI."
                            className="relative mt-4 text-lg text-muted-foreground"
                        />
                        <div className="relative mt-8 flex justify-center gap-3">
                            <Link href={stories.index()}>
                                <Button size="lg">Jelajahi Cerita</Button>
                            </Link>
                        </div>
                    </div>
                </HeroHighlight>

                <section className="mx-auto max-w-6xl px-4 py-16">
                    <h2 className="mb-6 text-2xl font-bold">Cerita Terbaru</h2>
                    {featuredStories.length === 0 ? (
                        <div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground">
                            Belum ada cerita yang dipublikasikan.
                        </div>
                    ) : (
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {featuredStories.map((story) => (
                                <Link
                                    key={story.id}
                                    href={stories.show.url(story.slug)}
                                >
                                    <Card className="h-full transition hover:shadow-md">
                                        {story.cover_image && (
                                            <img
                                                src={`/storage/${story.cover_image}`}
                                                alt={story.title}
                                                className="h-44 w-full object-cover"
                                            />
                                        )}
                                        <CardContent className="p-4">
                                            <h3 className="line-clamp-2 text-lg font-semibold">
                                                {story.title}
                                            </h3>
                                            {story.synopsis && (
                                                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                                    {story.synopsis}
                                                </p>
                                            )}
                                            <p className="mt-3 text-xs text-muted-foreground">
                                                {story.author?.name ??
                                                    'Unknown'}
                                            </p>
                                        </CardContent>
                                    </Card>
                                </Link>
                            ))}
                        </div>
                    )}
                </section>

                <footer className="border-t py-6 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} LAPI. Baca cerita online.
                </footer>
            </div>
        </>
    );
}
