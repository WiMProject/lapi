import { Head, router } from '@inertiajs/react';
import { CheckCircle2, Flag } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import admin from '@/routes/admin';

type Report = {
    id: number;
    reason: string;
    description?: string | null;
    reportable_type: string;
    status: string;
    reporter?: { id: number; name: string } | null;
};

export default function AdminReportsIndex({
    reports,
}: {
    reports: { data: Report[] };
}) {
    return (
        <>
            <Head title="Reports" />
            <AppPage>
                <PageHeader
                    eyebrow="Moderasi"
                    title="Laporan"
                    description="Tindak lanjuti laporan yang masuk dari pembaca."
                    icon={Flag}
                />

                {reports.data.length === 0 ? (
                    <EmptyState
                        icon={Flag}
                        title="Tidak ada laporan"
                        description="Laporan dari pengguna akan muncul di sini."
                    />
                ) : (
                    <Card className="border-border/70 p-0 shadow-sm">
                        <Table>
                            <TableHeader>
                                <TableRow className="bg-muted/40 hover:bg-muted/40">
                                    <TableHead>Pelapor</TableHead>
                                    <TableHead>Jenis</TableHead>
                                    <TableHead>Alasan</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead className="text-right">
                                        Aksi
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {reports.data.map((report) => (
                                    <TableRow key={report.id}>
                                        <TableCell className="font-medium">
                                            {report.reporter?.name ?? '-'}
                                        </TableCell>
                                        <TableCell className="text-sm text-muted-foreground">
                                            {report.reportable_type}
                                        </TableCell>
                                        <TableCell>
                                            <p className="max-w-xs truncate text-sm">
                                                {report.reason}
                                            </p>
                                            {report.description && (
                                                <p className="mt-0.5 max-w-xs truncate text-xs text-muted-foreground">
                                                    {report.description}
                                                </p>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            <StatusBadge
                                                status={report.status}
                                            />
                                        </TableCell>
                                        <TableCell className="text-right">
                                            {report.status !== 'resolved' && (
                                                <Button
                                                    type="button"
                                                    variant="outline"
                                                    size="sm"
                                                    onClick={() =>
                                                        router.patch(
                                                            admin.reports.update.url(
                                                                report.id,
                                                            ),
                                                            {
                                                                status: 'resolved',
                                                            },
                                                        )
                                                    }
                                                >
                                                    <CheckCircle2 className="size-3.5" />{' '}
                                                    Selesaikan
                                                </Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </Card>
                )}
            </AppPage>
        </>
    );
}
