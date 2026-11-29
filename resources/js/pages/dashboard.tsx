import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Bookmark,
    BookOpen,
    ClipboardList,
    FileText,
    Flag,
    LayoutGrid,
    Library,
    MessageSquare,
    PenLine,
    Plus,
    ShieldCheck,
    Star,
    Users,
} from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { RoleBadge } from '@/components/role-badge';
import { SectionHeading } from '@/components/section-heading';
import { StatCard } from '@/components/stat-card';
import { StatusBadge } from '@/components/status-badge';
import { roleThemes, type Role } from '@/lib/role-theme';

type RecentStory = {
    id: number;
    title: string;
    slug: string;
    status: string;
};

type BookmarkedStory = {
    id: number;
    story: { id: number; title: string; slug: string };
};

type ReadingProgress = {
    id: number;
    story: { id: number; title: string; slug: string };
    chapter: { id: number; title: string; position: number } | null;
};

type DashboardProps = {
    role?: string;
    stats?: Record<string, number>;
    recentStories?: RecentStory[];
    recentBookmarks?: BookmarkedStory[];
    recentProgress?: ReadingProgress[];
};

const statLabels: Record<string, { label: string; icon: typeof BookOpen }> = {
    users: { label: 'Total users', icon: Users },
    authors: { label: 'Authors', icon: PenLine },
    stories: { label: 'Stories', icon: BookOpen },
    published: { label: 'Published', icon: Library },
    drafts: { label: 'Drafts', icon: FileText },
    comments: { label: 'Comments', icon: MessageSquare },
    reports: { label: 'Open reports', icon: Flag },
    bookmarks: { label: 'Bookmarks', icon: Bookmark },
    ratings: { label: 'Ratings', icon: Star },
    reading: { label: 'In progress', icon: ClipboardList },
};

function StatsGrid({ stats }: { stats?: Record<string, number> }) {
    if (!stats || Object.keys(stats).length === 0) {
        return null;
    }

    return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {Object.entries(stats).map(([key, value]) => {
                const config = statLabels[key] ?? {
                    label: key.replaceAll('_', ' '),
                    icon: LayoutGrid,
                };
                const Icon = config.icon;

                return (
                    <StatCard
                        key={key}
                        label={config.label}
                        value={value ?? 0}
                        icon={Icon}
                    />
                );
            })}
        </div>
    );
}

function AdminView({ stats }: DashboardProps) {
    const shortcuts = [
        {
            title: 'Kelola Cerita',
            description: 'Tambah, edit, atau hapus cerita',
            href: '/admin/stories',
            icon: BookOpen,
        },
        {
            title: 'Kelola Pengguna',
            description: 'Atur peran dan status akun',
            href: '/admin/users',
            icon: Users,
        },
        {
            title: 'Moderasi Komentar',
            description: 'Sembunyikan konten yang melanggar',
            href: '/admin/comments',
            icon: MessageSquare,
        },
        {
            title: 'Laporan Masuk',
            description: 'Tindak lanjuti laporan pengguna',
            href: '/admin/reports',
            icon: Flag,
        },
        {
            title: 'Kategori',
            description: 'Atur kategori cerita',
            href: '/admin/categories',
            icon: Library,
        },
        {
            title: 'Pengajuan Penulis',
            description: 'Tinjau calon penulis baru',
            href: '/admin/author-applications',
            icon: ClipboardList,
        },
    ];

    return (
        <div className="space-y-8">
            <StatsGrid stats={stats} />

            <section>
                <SectionHeading
                    title="Aksi cepat"
                    description="Pintasan ke halaman yang paling sering digunakan"
                    icon={ShieldCheck}
                />
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {shortcuts.map((shortcut) => {
                        const Icon = shortcut.icon;

                        return (
                            <Link
                                key={shortcut.title}
                                href={shortcut.href}
                                className="group rounded-xl border bg-card p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-role/40 hover:shadow-md"
                            >
                                <div className="flex items-start justify-between">
                                    <div className="flex size-10 items-center justify-center rounded-xl bg-role-soft text-role">
                                        <Icon className="size-5" />
                                    </div>
                                    <ArrowRight className="size-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-role" />
                                </div>
                                <h3 className="mt-4 text-sm font-semibold">
                                    {shortcut.title}
                                </h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {shortcut.description}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

function AuthorView({ stats, recentStories }: DashboardProps) {
    return (
        <div className="space-y-8">
            <StatsGrid stats={stats} />

            <section>
                <SectionHeading
                    title="Cerita terbaru"
                    description="Draf dan cerita yang sudah kamu terbitkan"
                    icon={PenLine}
                    action={
                        <Button asChild variant="outline" size="sm">
                            <Link href="/author/stories">
                                Lihat semua <ArrowRight className="size-3.5" />
                            </Link>
                        </Button>
                    }
                />
                {!recentStories || recentStories.length === 0 ? (
                    <EmptyState
                        icon={BookOpen}
                        title="Belum ada cerita"
                        description="Mulai tulis cerita pertamamu dan bangun pembaca setia."
                        action={
                            <Button asChild size="sm">
                                <Link href="/author/stories/create">
                                    <Plus className="size-4" /> Cerita baru
                                </Link>
                            </Button>
                        }
                    />
                ) : (
                    <Card className="border-border/70 shadow-sm">
                        <CardContent className="divide-y p-0">
                            {recentStories.map((story) => (
                                <div
                                    key={story.id}
                                    className="flex items-center justify-between gap-4 px-5 py-4"
                                >
                                    <div className="min-w-0">
                                        <Link
                                            href={`/author/stories/${story.id}/edit`}
                                            className="truncate text-sm font-medium hover:text-role"
                                        >
                                            {story.title}
                                        </Link>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            /{story.slug}
                                        </p>
                                    </div>
                                    <StatusBadge status={story.status} />
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                )}
            </section>
        </div>
    );
}

function ReaderView({
    stats,
    recentBookmarks,
    recentProgress,
}: DashboardProps) {
    return (
        <div className="space-y-8">
            <StatsGrid stats={stats} />

            <div className="grid gap-6 lg:grid-cols-2">
                <section>
                    <SectionHeading
                        title="Lanjut membaca"
                        description="Cerita yang terakhir kamu baca"
                        icon={BookOpen}
                    />
                    {!recentProgress || recentProgress.length === 0 ? (
                        <EmptyState
                            icon={BookOpen}
                            title="Belum ada aktivitas membaca"
                            description="Mulai baca cerita untuk melihat progresmu di sini."
                            action={
                                <Button asChild variant="outline" size="sm">
                                    <Link href="/stories">Jelajahi cerita</Link>
                                </Button>
                            }
                        />
                    ) : (
                        <Card className="border-border/70 shadow-sm">
                            <CardContent className="divide-y p-0">
                                {recentProgress.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/stories/${item.story.slug}`}
                                        className="group flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-role-soft/40"
                                    >
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-medium group-hover:text-role">
                                                {item.story.title}
                                            </p>
                                            {item.chapter && (
                                                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                                                    Bab {item.chapter.position}{' '}
                                                    · {item.chapter.title}
                                                </p>
                                            )}
                                        </div>
                                        <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-role" />
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </section>

                <section>
                    <SectionHeading
                        title="Bookmark terbaru"
                        description="Cerita yang kamu simpan"
                        icon={Bookmark}
                    />
                    {!recentBookmarks || recentBookmarks.length === 0 ? (
                        <EmptyState
                            icon={Bookmark}
                            title="Belum ada bookmark"
                            description="Simpan cerita favorit agar mudah ditemukan lagi."
                            action={
                                <Button asChild variant="outline" size="sm">
                                    <Link href="/bookmarks">
                                        Lihat bookmark
                                    </Link>
                                </Button>
                            }
                        />
                    ) : (
                        <Card className="border-border/70 shadow-sm">
                            <CardContent className="divide-y p-0">
                                {recentBookmarks.map((item) => (
                                    <Link
                                        key={item.id}
                                        href={`/stories/${item.story.slug}`}
                                        className="group flex items-center justify-between gap-3 px-5 py-4 transition hover:bg-role-soft/40"
                                    >
                                        <span className="truncate text-sm font-medium group-hover:text-role">
                                            {item.story.title}
                                        </span>
                                        <ArrowRight className="size-4 shrink-0 text-muted-foreground group-hover:text-role" />
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>
                    )}
                </section>
            </div>
        </div>
    );
}

export default function Dashboard(props: DashboardProps) {
    const { auth } = usePage().props as {
        auth: { user?: { name?: string } | null } | null;
    };
    const role: Role =
        props.role === 'admin' || props.role === 'author'
            ? props.role
            : 'reader';
    const theme = roleThemes[role];
    const RoleIcon = theme.icon;

    const actions =
        role === 'admin' ? (
            <Button asChild>
                <Link href="/admin/dashboard">
                    <ShieldCheck className="size-4" /> Admin console
                </Link>
            </Button>
        ) : role === 'author' ? (
            <Button asChild>
                <Link href="/author/stories/create">
                    <Plus className="size-4" /> Cerita baru
                </Link>
            </Button>
        ) : (
            <>
                <Button asChild variant="outline">
                    <Link href="/bookmarks">
                        <Bookmark className="size-4" /> Bookmark
                    </Link>
                </Button>
                <Button asChild>
                    <Link href="/stories">
                        <Library className="size-4" /> Jelajahi cerita
                    </Link>
                </Button>
            </>
        );

    return (
        <>
            <Head title="Dashboard" />
            <AppPage>
                <PageHeader
                    eyebrow={theme.eyebrow}
                    title={`Halo, ${auth?.user?.name ?? 'penulis'}`}
                    description={theme.description}
                    icon={RoleIcon}
                    actions={actions}
                />

                <Card className="mb-8 overflow-hidden border-0 bg-[linear-gradient(120deg,var(--role-soft),var(--card))] shadow-sm">
                    <CardContent className="flex flex-wrap items-center justify-between gap-4 p-6">
                        <div className="flex items-center gap-4">
                            <div className="flex size-12 items-center justify-center rounded-2xl bg-card text-role shadow-sm ring-1 ring-role/15">
                                <RoleIcon className="size-6" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2">
                                    <p className="text-sm font-semibold">
                                        {theme.label} workspace
                                    </p>
                                    <RoleBadge role={role} />
                                </div>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {theme.description}
                                </p>
                            </div>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            {new Date().toLocaleDateString('id-ID', {
                                weekday: 'long',
                                day: 'numeric',
                                month: 'long',
                                year: 'numeric',
                            })}
                        </p>
                    </CardContent>
                </Card>

                {role === 'admin' && <AdminView {...props} />}
                {role === 'author' && <AuthorView {...props} />}
                {role === 'reader' && <ReaderView {...props} />}
            </AppPage>
        </>
    );
}
