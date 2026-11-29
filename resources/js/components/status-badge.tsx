import { cn } from '@/lib/utils';

const statuses: Record<string, { label: string; className: string }> = {
    published: {
        label: 'Published',
        className:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    draft: {
        label: 'Draft',
        className:
            'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    },
    pending: {
        label: 'Pending',
        className:
            'bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    },
    approved: {
        label: 'Approved',
        className:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    rejected: {
        label: 'Rejected',
        className:
            'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    },
    visible: {
        label: 'Visible',
        className:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    hidden: {
        label: 'Hidden',
        className:
            'bg-slate-200 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
    },
    open: {
        label: 'Open',
        className:
            'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    },
    resolved: {
        label: 'Resolved',
        className:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    active: {
        label: 'Active',
        className:
            'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
    },
    banned: {
        label: 'Banned',
        className:
            'bg-rose-100 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    },
};

export function StatusBadge({
    status,
    className,
}: {
    status: string | null | undefined;
    className?: string;
}) {
    const key = (status ?? 'unknown').toLowerCase();
    const config = statuses[key] ?? {
        label: status
            ? status.charAt(0).toUpperCase() + status.slice(1)
            : 'Unknown',
        className:
            'bg-slate-200 text-slate-700 dark:bg-slate-500/15 dark:text-slate-300',
    };

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap',
                config.className,
                className,
            )}
        >
            <span className="size-1.5 rounded-full bg-current" />
            {config.label}
        </span>
    );
}
