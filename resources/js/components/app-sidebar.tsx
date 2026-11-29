import { Link, usePage } from '@inertiajs/react';
import {
    Bookmark,
    BookOpen,
    ClipboardList,
    Flag,
    FolderGit2,
    Home,
    LayoutGrid,
    Library,
    MessageSquare,
    PenTool,
    Settings2,
    ShieldCheck,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { RoleBadge } from '@/components/role-badge';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { dashboard, home } from '@/routes';
import stories from '@/routes/stories';
import { normalizeRole } from '@/lib/role-theme';
import type { NavItem } from '@/types';

export function AppSidebar() {
    const { auth } = usePage().props as {
        auth: { user: { role?: string } | null };
    };
    const role = normalizeRole(auth?.user?.role);
    const mainNavItems: NavItem[] = [
        {
            title: 'Dashboard',
            href: dashboard(),
            icon: LayoutGrid,
            group: 'Menu utama',
        },
        {
            title: 'Jelajahi Cerita',
            href: stories.index(),
            icon: Library,
            group: 'Menu utama',
        },
        {
            title: 'Bookmarks',
            href: '/bookmarks',
            icon: Bookmark,
            group: 'Menu utama',
        },
        {
            title: 'Beranda',
            href: home(),
            icon: Home,
            group: 'Menu utama',
        },
    ];

    if (role === 'author' || role === 'admin') {
        mainNavItems.push({
            title: 'My Stories',
            href: '/author/stories',
            icon: BookOpen,
            group: role === 'author' ? 'Studio penulis' : 'Manajemen',
        });
    }

    if (role === 'reader') {
        mainNavItems.push({
            title: 'Become Author',
            href: '/author/apply',
            icon: PenTool,
            group: 'Untuk kamu',
        });
    }

    if (role === 'admin') {
        mainNavItems.push(
            {
                title: 'Overview',
                href: '/admin/dashboard',
                icon: ShieldCheck,
                group: 'Administrasi',
            },
            {
                title: 'Manage Stories',
                href: '/admin/stories',
                icon: BookOpen,
                group: 'Administrasi',
            },
            {
                title: 'Categories',
                href: '/admin/categories',
                icon: Library,
                group: 'Administrasi',
            },
            {
                title: 'Users',
                href: '/admin/users',
                icon: Users,
                group: 'Administrasi',
            },
            {
                title: 'Comments',
                href: '/admin/comments',
                icon: MessageSquare,
                group: 'Moderasi',
            },
            {
                title: 'Reports',
                href: '/admin/reports',
                icon: Flag,
                group: 'Moderasi',
            },
            {
                title: 'Applications',
                href: '/admin/author-applications',
                icon: ClipboardList,
                group: 'Moderasi',
            },
        );
    }

    if (role !== 'admin') {
        mainNavItems.push({
            title: 'Settings',
            href: '/settings/profile',
            icon: Settings2,
            group: 'Akun',
        });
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
                    <SidebarMenuItem className="px-2 pt-1 group-data-[collapsible=icon]:hidden">
                        <div className="flex items-center justify-between rounded-lg bg-role-soft px-2.5 py-2">
                            <span className="text-[10px] font-semibold tracking-wider text-role-ink/70 uppercase">
                                Workspace
                            </span>
                            <RoleBadge role={role} />
                        </div>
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
