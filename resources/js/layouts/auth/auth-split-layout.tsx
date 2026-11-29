import { Link } from '@inertiajs/react';
import { BookOpen, PenLine, Sparkles } from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import type { AuthLayoutProps } from '@/types';

const highlights = [
    { icon: BookOpen, text: 'Ribuan cerita dari berbagai genre' },
    { icon: PenLine, text: 'Terbitkan karya sendiri sebagai penulis' },
    { icon: Sparkles, text: 'Simpan favorit dan lanjutkan membaca' },
];

export default function AuthSplitLayout({
    children,
    title,
    description,
}: AuthLayoutProps) {
    return (
        <div className="relative grid h-dvh flex-col items-center justify-center px-6 sm:px-0 lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col justify-between overflow-hidden p-10 text-white lg:flex dark:border-r">
                <div className="absolute inset-0 bg-slate-950" />
                <div className="absolute -top-24 -left-24 size-96 rounded-full bg-role/25 blur-3xl" />
                <div className="absolute -right-32 -bottom-24 size-96 rounded-full bg-role/15 blur-3xl" />

                <Link
                    href={home()}
                    className="relative z-20 flex items-center text-lg font-semibold"
                >
                    <AppLogoIcon className="mr-2 size-8 fill-current text-white" />
                    LAPI
                </Link>

                <div className="relative z-20 max-w-md">
                    <p className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
                        Selamat datang di LAPI
                    </p>
                    <h2 className="mt-4 text-4xl leading-tight font-semibold tracking-tight">
                        Setiap cerita punya pembaca yang tepat.
                    </h2>
                    <p className="mt-4 text-sm leading-relaxed text-white/70">
                        Tempat membaca, menyimpan, dan menerbitkan cerita dalam
                        satu ruang yang nyaman.
                    </p>
                    <ul className="mt-8 space-y-3">
                        {highlights.map((highlight) => {
                            const Icon = highlight.icon;

                            return (
                                <li
                                    key={highlight.text}
                                    className="flex items-center gap-3 text-sm text-white/80"
                                >
                                    <span className="flex size-8 items-center justify-center rounded-lg bg-white/10">
                                        <Icon className="size-4" />
                                    </span>
                                    {highlight.text}
                                </li>
                            );
                        })}
                    </ul>
                </div>

                <p className="relative z-20 text-xs text-white/40">
                    © {new Date().getFullYear()} LAPI. Baca cerita online.
                </p>
            </div>

            <div className="w-full lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[380px]">
                    <Link
                        href={home()}
                        className="relative z-20 flex items-center justify-center lg:hidden"
                    >
                        <AppLogoIcon className="h-10 fill-current text-black sm:h-12 dark:text-white" />
                    </Link>
                    <div className="flex flex-col items-start gap-2 text-left sm:items-center sm:text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            {title}
                        </h1>
                        <p className="text-sm text-balance text-muted-foreground">
                            {description}
                        </p>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
