import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    children: ReactNode;
    width?: 'wide' | 'standard' | 'narrow';
    className?: string;
};

const widths = {
    wide: 'max-w-6xl',
    standard: 'max-w-5xl',
    narrow: 'max-w-3xl',
};

/** Consistent page canvas with a soft role-tinted glow behind the header. */
export function AppPage({ children, width = 'wide', className }: Props) {
    return (
        <div
            className={cn(
                'relative isolate min-h-[calc(100vh-4rem)]',
                className,
            )}
        >
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-72 bg-[radial-gradient(ellipse_at_top,var(--role-soft),transparent_72%)] opacity-80"
            />
            <div
                className={cn(
                    'mx-auto w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-8',
                    widths[width],
                )}
            >
                {children}
            </div>
        </div>
    );
}
