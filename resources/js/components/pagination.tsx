import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type PaginationLinks = {
    url: string | null;
    label: string;
    active: boolean;
};

function decodeLabel(label: string): string {
    return label
        .replace(/&laquo;/g, '«')
        .replace(/&raquo;/g, '»')
        .replace(/&hellip;/g, '…')
        .replace(/&amp;/g, '&');
}

export function Pagination({
    links,
    className,
}: {
    links: PaginationLinks[];
    className?: string;
}) {
    if (!links || links.length <= 3) {
        return null;
    }

    return (
        <nav
            aria-label="Pagination"
            className={cn(
                'mt-8 flex flex-wrap items-center justify-center gap-1.5',
                className,
            )}
        >
            {links.map((link, index) => {
                const label = decodeLabel(link.label);
                const isPrevious = label.includes('«');
                const isNext = label.includes('»');

                return (
                    <Link
                        key={`${link.url ?? 'disabled'}-${index}`}
                        href={link.url ?? '#'}
                        aria-current={link.active ? 'page' : undefined}
                        className={cn(
                            'inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg border px-3 text-xs font-medium transition',
                            link.active
                                ? 'border-role bg-role text-primary-foreground shadow-sm'
                                : 'bg-card hover:border-role/40 hover:bg-role-soft hover:text-role-ink',
                            !link.url && 'pointer-events-none opacity-40',
                        )}
                    >
                        {isPrevious && <ChevronLeft className="size-3.5" />}
                        {!isPrevious && !isNext && label}
                        {isNext && <ChevronRight className="size-3.5" />}
                    </Link>
                );
            })}
        </nav>
    );
}
