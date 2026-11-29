import { Head, router } from '@inertiajs/react';
import { Eye, EyeOff, MessageSquare, Trash2 } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import admin from '@/routes/admin';

type Comment = {
    id: number;
    body: string;
    status: string;
    created_at: string;
    user?: { id: number; name: string } | null;
};

export default function AdminCommentsIndex({
    comments,
}: {
    comments: { data: Comment[] };
}) {
    return (
        <>
            <Head title="Comments" />
            <AppPage>
                <PageHeader
                    eyebrow="Moderasi"
                    title="Komentar"
                    description="Tinjau komentar pembaca dan sembunyikan konten yang tidak sesuai."
                    icon={MessageSquare}
                />

                {comments.data.length === 0 ? (
                    <EmptyState
                        icon={MessageSquare}
                        title="Belum ada komentar"
                        description="Komentar dari pembaca akan tampil di sini untuk ditinjau."
                    />
                ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                        {comments.data.map((comment) => (
                            <Card
                                key={comment.id}
                                className="border-border/70 shadow-sm"
                            >
                                <CardContent className="p-5">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex size-8 items-center justify-center rounded-full bg-role-soft text-xs font-semibold text-role">
                                                {(comment.user?.name ?? '?')
                                                    .charAt(0)
                                                    .toUpperCase()}
                                            </span>
                                            <div>
                                                <p className="text-sm font-semibold">
                                                    {comment.user?.name ??
                                                        'Unknown'}
                                                </p>
                                                <p className="text-xs text-muted-foreground">
                                                    {new Date(
                                                        comment.created_at,
                                                    ).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <StatusBadge status={comment.status} />
                                    </div>

                                    <p className="mt-4 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
                                        {comment.body}
                                    </p>

                                    <div className="mt-4 flex flex-wrap gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            size="sm"
                                            onClick={() =>
                                                router.patch(
                                                    admin.comments.update.url(
                                                        comment.id,
                                                    ),
                                                    {
                                                        status:
                                                            comment.status ===
                                                            'visible'
                                                                ? 'hidden'
                                                                : 'visible',
                                                    },
                                                )
                                            }
                                        >
                                            {comment.status === 'visible' ? (
                                                <EyeOff className="size-3.5" />
                                            ) : (
                                                <Eye className="size-3.5" />
                                            )}
                                            {comment.status === 'visible'
                                                ? 'Sembunyikan'
                                                : 'Tampilkan'}
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="sm"
                                            className="text-destructive hover:text-destructive"
                                            onClick={() =>
                                                router.delete(
                                                    admin.comments.destroy.url(
                                                        comment.id,
                                                    ),
                                                )
                                            }
                                        >
                                            <Trash2 className="size-3.5" />{' '}
                                            Hapus
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </AppPage>
        </>
    );
}
