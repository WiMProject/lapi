import { Head, Link, router } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function AdminUsersIndex({ users }: { users: any }) {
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
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Manage Users</h1>
                <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 text-left">Name</th>
                                <th className="px-4 py-3 text-left">Email</th>
                                <th className="px-4 py-3 text-left">Role</th>
                                <th className="px-4 py-3 text-left">Status</th>
                                <th className="px-4 py-3 text-right">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.map((user: any) => (
                                <tr key={user.id} className="border-t">
                                    <td className="px-4 py-3 font-medium">
                                        {user.name}
                                    </td>
                                    <td className="px-4 py-3">{user.email}</td>
                                    <td className="px-4 py-3">{user.role}</td>
                                    <td className="px-4 py-3">{user.status}</td>
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex justify-end gap-2">
                                            {['user', 'author', 'admin'].map(
                                                (role) => (
                                                    <button
                                                        key={role}
                                                        onClick={() =>
                                                            updateRole(
                                                                user.id,
                                                                role,
                                                            )
                                                        }
                                                        className="rounded-md border px-2 py-1 text-xs"
                                                    >
                                                        {role}
                                                    </button>
                                                ),
                                            )}
                                            <button
                                                onClick={() =>
                                                    router.delete(
                                                        admin.users.destroy.url(
                                                            user.id,
                                                        ),
                                                    )
                                                }
                                                className="rounded-md border border-destructive px-2 py-1 text-xs text-destructive"
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="mt-4 text-sm text-muted-foreground">
                    <Link href={admin.stories.index.url()}>
                        Back to stories
                    </Link>
                </div>
            </div>
        </>
    );
}
