import type { LucideIcon } from 'lucide-react';
import { BookOpen, Eye, PenLine, ShieldCheck } from 'lucide-react';

export type Role = 'reader' | 'author' | 'admin' | 'guest';

export type RoleTheme = {
    label: string;
    shortLabel: string;
    eyebrow: string;
    description: string;
    icon: LucideIcon;
    badgeClass: string;
    dotClass: string;
};

export const roleThemes: Record<Role, RoleTheme> = {
    reader: {
        label: 'Reader',
        shortLabel: 'Reader',
        eyebrow: 'Reader workspace',
        description: 'Temukan cerita, simpan favorit, dan lanjutkan membaca.',
        icon: BookOpen,
        badgeClass:
            'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
        dotClass: 'bg-indigo-500',
    },
    author: {
        label: 'Author',
        shortLabel: 'Penulis',
        eyebrow: 'Author studio',
        description: 'Kelola cerita dan bab, lalu pantau pembaca karyamu.',
        icon: PenLine,
        badgeClass:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
        dotClass: 'bg-emerald-500',
    },
    admin: {
        label: 'Administrator',
        shortLabel: 'Admin',
        eyebrow: 'Control center',
        description: 'Pantau platform, moderasi konten, dan kelola pengguna.',
        icon: ShieldCheck,
        badgeClass:
            'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
        dotClass: 'bg-rose-500',
    },
    guest: {
        label: 'Guest',
        shortLabel: 'Tamu',
        eyebrow: 'LAPI',
        description: 'Jelajahi cerita tanpa perlu masuk.',
        icon: Eye,
        badgeClass:
            'bg-slate-100 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
        dotClass: 'bg-slate-500',
    },
};

export function normalizeRole(role?: string | null): Role {
    if (role === 'admin' || role === 'author') {
        return role;
    }

    return role === 'reader' || role === 'guest' ? role : 'reader';
}
