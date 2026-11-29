import { Link } from '@inertiajs/react';
import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarSeparator,
} from '@/components/ui/sidebar';
import { useCurrentUrl } from '@/hooks/use-current-url';
import type { NavItem } from '@/types';

export function NavMain({ items }: { items: NavItem[] }) {
    const { isCurrentUrl } = useCurrentUrl();

    const groups = items.reduce<Record<string, NavItem[]>>((acc, item) => {
        const key = item.group ?? 'Workspace';
        acc[key] = [...(acc[key] ?? []), item];

        return acc;
    }, {});

    const groupEntries = Object.entries(groups);

    return (
        <>
            {groupEntries.map(([group, groupItems], groupIndex) => (
                <div key={group}>
                    {groupIndex > 0 && (
                        <SidebarSeparator className="mx-0 my-2" />
                    )}
                    <SidebarGroup className="px-2 py-0">
                        <SidebarGroupLabel>{group}</SidebarGroupLabel>
                        <SidebarMenu>
                            {groupItems.map((item) => (
                                <SidebarMenuItem key={item.title}>
                                    <SidebarMenuButton
                                        asChild
                                        isActive={isCurrentUrl(item.href)}
                                        tooltip={{ children: item.title }}
                                    >
                                        <Link href={item.href} prefetch>
                                            {item.icon && <item.icon />}
                                            <span>{item.title}</span>
                                        </Link>
                                    </SidebarMenuButton>
                                </SidebarMenuItem>
                            ))}
                        </SidebarMenu>
                    </SidebarGroup>
                </div>
            ))}
        </>
    );
}
