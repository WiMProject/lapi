import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type Props = {
    title: string;
    description?: string;
    icon?: LucideIcon;
    action?: ReactNode;
};

export function SectionHeading({
    title,
    description,
    icon: Icon,
    action,
}: Props) {
    return (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
                {Icon && (
                    <span className="flex size-8 items-center justify-center rounded-lg bg-role-soft text-role">
                        <Icon className="size-4" />
                    </span>
                )}
                <div>
                    <h2 className="text-base font-semibold tracking-tight">
                        {title}
                    </h2>
                    {description && (
                        <p className="text-xs text-muted-foreground">
                            {description}
                        </p>
                    )}
                </div>
            </div>
            {action}
        </div>
    );
}
