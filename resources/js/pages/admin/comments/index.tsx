import { Head, router } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function AdminCommentsIndex({ comments }: { comments: any }) {
    return (
        <>
            <Head title="Comments" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Comments</h1>
                <div className="space-y-3">
                    {comments.data.map((c: any) => (
                        <div key={c.id} className="rounded-lg border p-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">
                                    {c.user?.name ?? 'Unknown'}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    {c.status}
                                </span>
                            </div>
                            <p className="mt-2 text-sm">{c.body}</p>
                            <div className="mt-3 flex gap-2">
                                <button
                                    onClick={() =>
                                        router.patch(
                                            admin.comments.update.url(c.id),
                                            {
                                                status:
                                                    c.status === 'visible'
                                                        ? 'hidden'
                                                        : 'visible',
                                            },
                                        )
                                    }
                                    className="text-xs hover:underline"
                                >
                                    Toggle visibility
                                </button>
                                <button
                                    onClick={() =>
                                        router.delete(
                                            admin.comments.destroy.url(c.id),
                                        )
                                    }
                                    className="text-xs text-destructive hover:underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}
