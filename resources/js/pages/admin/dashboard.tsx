import { Head } from '@inertiajs/react';

export default function AdminDashboard({ stats }: { stats: any }) {
    return (
        <>
            <Head title="Admin Dashboard" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Admin Dashboard</h1>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {Object.entries(stats).map(([key, value]) => (
                        <div key={key} className="rounded-lg border p-4">
                            <p className="text-sm text-muted-foreground">
                                {key}
                            </p>
                            <p className="mt-2 text-2xl font-bold">
                                {String(value)}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
