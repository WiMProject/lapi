import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
    title: string;
    description?: string;
    eyebrow?: string;
    icon?: LucideIcon;
    actions?: ReactNode;
    className?: string;
};

export function PageHeader({
    title,
    description,
    eyebrow,
    icon: Icon,
    actions,
    className,
}: Props) {
    return (
        <div
            className={cn(
                'mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between',
                className,
            )}
        >
            <div className="min-w-0 space-y-2">
                {eyebrow && (
                    <p className="text-[11px] font-semibold tracking-[0.18em] text-role uppercase">
                        {eyebrow}
                    </p>
                )}
                <div className="flex items-start gap-3">
                    {Icon && (
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-role-soft text-role ring-1 ring-role/20">
                            <Icon className="size-5" />
                        </div>
                    )}
                    <div className="min-w-0">
                        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                            {title}
                        </h1>
                        {description && (
                            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                                {description}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {actions && (
                <div className="flex flex-wrap items-center gap-2">
                    {actions}
                </div>
            )}
        </div>
    );
}
