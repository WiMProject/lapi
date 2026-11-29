import type { LucideIcon } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export function StatCard({
    label,
    value,
    icon: Icon,
    hint,
}: {
    label: string;
    value: string | number;
    icon: LucideIcon;
    hint?: string;
}) {
    return (
        <Card className="relative overflow-hidden border-border/70 bg-card/80 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <div
                aria-hidden="true"
                className="absolute -top-10 -right-10 size-28 rounded-full bg-role-soft opacity-70 blur-2xl"
            />
            <CardContent className="relative flex items-start justify-between gap-3 p-5">
                <div className="min-w-0">
                    <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                        {label}
                    </p>
                    <p className="mt-2 text-3xl font-semibold tracking-tight tabular-nums">
                        {value}
                    </p>
                    {hint && (
                        <p className="mt-1 truncate text-xs text-muted-foreground">
                            {hint}
                        </p>
                    )}
                </div>
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-role-soft text-role">
                    <Icon className="size-5" />
                </div>
            </CardContent>
        </Card>
    );
}
