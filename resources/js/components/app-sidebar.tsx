import { Link, usePage } from '@inertiajs/react';
import {
    Bookmark,
    BookOpen,
    ClipboardList,
    Flag,
    FolderGit2,
    LayoutGrid,
    Library,
    MessageSquare,
    PenTool,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard } from '@/routes';
import stories from '@/routes/stories';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { auth } = usePage().props as {
        auth: { user: { role?: string } | null };
    };
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
        },
        {
            title: 'Stories',
            href: stories.index(),
            icon: Library,
        },
        {
            title: 'Bookmarks',
            href: '/bookmarks',
            icon: Bookmark,
        },
    ];

    if (auth?.user?.role === 'author' || auth?.user?.role === 'admin') {
        mainNavItems.push({
            title: 'My Stories',
            href: '/author/stories',
            icon: BookOpen,
        });
    }

    if (auth?.user?.role === 'user') {
        mainNavItems.push({
            title: 'Become Author',
            href: '/author/apply',
            icon: PenTool,
        });
    }

    if (auth?.user?.role === 'admin') {
        mainNavItems.push(
            {
                title: 'Admin Dashboard',
                href: '/admin/dashboard',
                icon: LayoutGrid,
            },
            { title: 'Manage Stories', href: '/admin/stories', icon: BookOpen },
            { title: 'Categories', href: '/admin/categories', icon: Library },
            { title: 'Users', href: '/admin/users', icon: Users },
            { title: 'Comments', href: '/admin/comments', icon: MessageSquare },
            { title: 'Reports', href: '/admin/reports', icon: Flag },
            {
                title: 'Applications',
                href: '/admin/author-applications',
                icon: ClipboardList,
            },
        );
    }

    const footerNavItems: NavItem[] = [
        {
            title: 'Repository',
            href: 'https://github.com/WiMProject/lapi',
            icon: FolderGit2,
        },
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
