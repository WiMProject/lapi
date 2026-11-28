import { Head, router } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function AdminAuthorApplicationsIndex({
    applications,
}: {
    applications: any;
}) {
    const review = (id: number, status: string) => {
        router.patch(admin.authorApplications.update.url(id), {
            status,
            review_notes: '',
        });
    };

    return (
        <>
            <Head title="Author Applications" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Author Applications</h1>
                <div className="space-y-4">
                    {applications.data.map((app: any) => (
                        <div key={app.id} className="rounded-lg border p-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium">
                                        {app.user?.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        {app.user?.email}
                                    </p>
                                </div>
                                <span className="text-sm">{app.status}</span>
                            </div>
                            <p className="mt-3 text-sm">{app.reason}</p>
                            {app.status === 'pending' && (
                                <div className="mt-3 flex gap-2">
                                    <button
                                        onClick={() =>
                                            review(app.id, 'approved')
                                        }
                                        className="rounded-md bg-primary px-3 py-1 text-xs text-primary-foreground"
                                    >
                                        Approve
                                    </button>
                                    <button
                                        onClick={() =>
                                            review(app.id, 'rejected')
                                        }
                                        className="rounded-md border px-3 py-1 text-xs"
                                    >
                                        Reject
                                    </button>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
