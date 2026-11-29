import { Head, Link, router } from '@inertiajs/react';
import { Trash2, Users } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PageHeader } from '@/components/page-header';
import { RoleBadge } from '@/components/role-badge';
import { StatusBadge } from '@/components/status-badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { normalizeRole } from '@/lib/role-theme';
import { cn } from '@/lib/utils';
import admin from '@/routes/admin';

type User = {
    id: number;
    name: string;
    email: string;
    role: string;
    status: string;
};

export default function AdminUsersIndex({
    users,
}: {
    users: { data: User[] };
}) {
    const updateRole = (id: number, role: string) => {
        router.patch(admin.users.update.url(id), {
            role,
            status: 'active',
            banned: false,
        });
    };

    return (
        <>
            <Head title="Manage Users" />
            <AppPage>
                <PageHeader
                    eyebrow="Administrasi"
                    title="Kelola Pengguna"
                    description="Atur peran pengguna dan pantau status akun mereka."
                    icon={Users}
                    actions={
                        <Button asChild variant="outline">
                            <Link href={admin.stories.index.url()}>
                                Kelola cerita
                            </Link>
                        </Button>
                    }
                />

                <Card className="border-border/70 p-0 shadow-sm">
                    <Table>
                        <TableHeader>
                            <TableRow className="bg-muted/40 hover:bg-muted/40">
                                <TableHead>Nama</TableHead>
                                <TableHead>Email</TableHead>
                                <TableHead>Peran</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">
                                    Aksi
                                </TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <span className="flex size-8 items-center justify-center rounded-full bg-role-soft text-xs font-semibold text-role">
                                                {user.name
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                            <span className="font-medium">
                                                {user.name}
                                            </span>
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-xs text-muted-foreground">
                                        {user.email}
                                    </TableCell>
                                    <TableCell>
                                        <RoleBadge
                                            role={normalizeRole(user.role)}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        <StatusBadge status={user.status} />
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap justify-end gap-1.5">
                                            {(
                                                [
                                                    'user',
                                                    'author',
                                                    'admin',
                                                ] as const
                                            ).map((role) => (
                                                <button
                                                    key={role}
                                                    type="button"
                                                    onClick={() =>
                                                        updateRole(
                                                            user.id,
                                                            role,
                                                        )
                                                    }
                                                    className={cn(
                                                        'rounded-md border px-2 py-1 text-[11px] font-medium transition',
                                                        user.role === role
                                                            ? 'border-role bg-role text-primary-foreground'
                                                            : 'bg-card text-muted-foreground hover:border-role/40 hover:text-foreground',
                                                    )}
                                                >
                                                    {role}
                                                </button>
                                            ))}
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="icon"
                                                className="text-destructive hover:text-destructive"
                                                onClick={() =>
                                                    router.delete(
                                                        admin.users.destroy.url(
                                                            user.id,
                                                        ),
                                                    )
                                                }
                                            >
                                                <Trash2 className="size-4" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                    <CardContent className="border-t py-3 text-xs text-muted-foreground">
                        Klik peran untuk mengubah akses pengguna secara
                        langsung.
                    </CardContent>
                </Card>
            </AppPage>
        </>
    );
}
