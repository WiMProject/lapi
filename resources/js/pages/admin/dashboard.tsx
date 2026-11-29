import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BookOpen,
    ClipboardList,
    FileText,
    Flag,
    Library,
    MessageSquare,
    ShieldCheck,
    Users,
} from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { SectionHeading } from '@/components/section-heading';
import { StatCard } from '@/components/stat-card';

type Stats = Record<string, number>;

const statConfig: Record<string, { label: string; icon: typeof Users }> = {
    users: { label: 'Total pengguna', icon: Users },
    authors: { label: 'Penulis', icon: ShieldCheck },
    stories: { label: 'Total cerita', icon: BookOpen },
    published: { label: 'Terbit', icon: Library },
    drafts: { label: 'Draf', icon: FileText },
    comments: { label: 'Komentar', icon: MessageSquare },
    reports: { label: 'Laporan terbuka', icon: Flag },
};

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

export default function AdminDashboard({ stats }: { stats: Stats }) {
    return (
        <>
            <Head title="Admin Dashboard" />
            <AppPage>
                <PageHeader
                    eyebrow="Control center"
                    title="Dashboard Admin"
                    description="Ringkasan kondisi platform dan pintasan untuk pengelolaan konten."
                    icon={ShieldCheck}
                    actions={
                        <span className="inline-flex items-center gap-2 rounded-full bg-role-soft px-3 py-1.5 text-xs font-medium text-role-ink">
                            <span className="size-1.5 rounded-full bg-role" />
                            Semua sistem normal
                        </span>
                    }
                />

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Object.entries(stats ?? {}).map(([key, value]) => {
                        const config = statConfig[key] ?? {
                            label: key.replaceAll('_', ' '),
                            icon: ShieldCheck,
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

                <section className="mt-8">
                    <SectionHeading
                        title="Aksi cepat"
                        description="Pintasan ke halaman pengelolaan"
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

                <Card className="mt-8 overflow-hidden border-0 bg-[linear-gradient(120deg,var(--role-soft),var(--card))] shadow-sm">
                    <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                        <div>
                            <p className="text-sm font-semibold">
                                Butuh melihat seluruh aktivitas?
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                Dashboard utama merangkum aktivitas lintas
                                peran.
                            </p>
                        </div>
                        <Link
                            href="/dashboard"
                            className="inline-flex items-center gap-1 text-sm font-medium text-role hover:underline"
                        >
                            Buka dashboard utama{' '}
                            <ArrowRight className="size-4" />
                        </Link>
                    </CardContent>
                </Card>
            </AppPage>
        </>
    );
}
