import { Head, router } from '@inertiajs/react';
import { Check, ClipboardList, X } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import admin from '@/routes/admin';

type Application = {
    id: number;
    reason: string;
    status: string;
    review_notes?: string | null;
    user?: { id: number; name: string; email: string } | null;
};

export default function AdminAuthorApplicationsIndex({
    applications,
}: {
    applications: { data: Application[] };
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
            <AppPage>
                <PageHeader
                    eyebrow="Moderasi"
                    title="Pengajuan Penulis"
                    description="Tinjau permohonan menjadi penulis dan berikan keputusan."
                    icon={ClipboardList}
                />

                {applications.data.length === 0 ? (
                    <EmptyState
                        icon={ClipboardList}
                        title="Tidak ada pengajuan"
                        description="Pengajuan baru dari pengguna akan muncul di sini."
                    />
                ) : (
                    <div className="grid gap-4 lg:grid-cols-2">
                        {applications.data.map((application) => (
                            <Card
                                key={application.id}
                                className="border-border/70 shadow-sm"
                            >
                                <CardContent className="p-5">
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <p className="text-sm font-semibold">
                                                {application.user?.name ??
                                                    'Unknown'}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {application.user?.email}
                                            </p>
                                        </div>
                                        <StatusBadge
                                            status={application.status}
                                        />
                                    </div>

                                    <p className="mt-4 rounded-lg bg-muted/50 p-3 text-sm leading-relaxed">
                                        {application.reason}
                                    </p>

                                    {application.review_notes && (
                                        <p className="mt-3 text-xs text-muted-foreground">
                                            Catatan: {application.review_notes}
                                        </p>
                                    )}

                                    {application.status === 'pending' && (
                                        <div className="mt-4 flex gap-2">
                                            <Button
                                                type="button"
                                                size="sm"
                                                onClick={() =>
                                                    review(
                                                        application.id,
                                                        'approved',
                                                    )
                                                }
                                            >
                                                <Check className="size-3.5" />{' '}
                                                Setujui
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="outline"
                                                onClick={() =>
                                                    review(
                                                        application.id,
                                                        'rejected',
                                                    )
                                                }
                                            >
                                                <X className="size-3.5" /> Tolak
                                            </Button>
                                        </div>
                                    )}
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </AppPage>
        </>
    );
}
