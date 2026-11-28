import { Head, Link, usePage } from '@inertiajs/react';
import { BookOpen, Library } from 'lucide-react';
import stories from '@/routes/stories';
import { dashboard, login, register } from '@/routes';

type Story = {
    id: number;
    title: string;
    slug: string;
    synopsis: string | null;
    cover_image: string | null;
    published_at: string | null;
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
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-lg font-bold"
                        >
                            <BookOpen className="h-5 w-5" />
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
                                    href={dashboard()}
                                    className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                                >
                                    Dashboard
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        href={login()}
                                        className="hover:underline"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={register()}
                                        className="rounded-md bg-primary px-3 py-1.5 text-primary-foreground"
                                    >
                                        Register
                                    </Link>
                                </>
                            )}
                        </nav>
                    </div>
                </header>

                <main>
                    <section className="mx-auto max-w-6xl px-4 py-16 text-center">
                        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                            Baca Cerita Online
                        </h1>
                        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                            Temukan dan baca cerita menarik kapan saja. Tulis
                            dan kelola cerita Anda sebagai admin.
                        </p>
                        <div className="mt-8 flex justify-center gap-3">
                            <Link
                                href={stories.index()}
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                            >
                                <Library className="h-4 w-4" />
                                Jelajahi Cerita
                            </Link>
                        </div>
                    </section>

                    <section className="mx-auto max-w-6xl px-4 pb-16">
                        <h2 className="mb-6 text-2xl font-bold">
                            Cerita Terbaru
                        </h2>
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
                                        className="group overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm transition hover:shadow-md"
                                    >
                                        {story.cover_image ? (
                                            <img
                                                src={`/storage/${story.cover_image}`}
                                                alt={story.title}
                                                className="h-44 w-full object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-44 w-full items-center justify-center bg-muted text-muted-foreground">
                                                No cover
                                            </div>
                                        )}
                                        <div className="p-4">
                                            <h3 className="line-clamp-2 text-lg font-semibold group-hover:text-primary">
                                                {story.title}
                                            </h3>
                                            {story.synopsis && (
                                                <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
                                                    {story.synopsis}
                                                </p>
                                            )}
                                            <div className="mt-3 text-xs text-muted-foreground">
                                                {story.author?.name ??
                                                    'Unknown'}
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </section>
                </main>

                <footer className="border-t py-6 text-center text-sm text-muted-foreground">
                    © {new Date().getFullYear()} LAPI. Baca cerita online.
                </footer>
            </div>
        </>
    );
}
