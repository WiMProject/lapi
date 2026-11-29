import { roleThemes, type Role } from '@/lib/role-theme';
import { cn } from '@/lib/utils';

export function RoleBadge({
    role,
    className,
    showLabel = true,
}: {
    role: Role;
    className?: string;
    showLabel?: boolean;
}) {
    const theme = roleThemes[role];
    const Icon = theme.icon;

    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold',
                theme.badgeClass,
                className,
            )}
        >
            <Icon className="size-3" />
            {showLabel && theme.label}
        </span>
    );
}
