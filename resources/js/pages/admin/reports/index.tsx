import { Head } from '@inertiajs/react';

export default function AdminReportsIndex({ reports }: { reports: any }) {
    return (
        <>
            <Head title="Reports" />
            <div className="mx-auto w-full max-w-6xl px-4 py-8">
                <h1 className="mb-6 text-2xl font-bold">Reports</h1>
                <div className="overflow-x-auto rounded-lg border">
                    <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-4 py-3 text-left">
                                    Reporter
                                </th>
                                <th className="px-4 py-3 text-left">Type</th>
                                <th className="px-4 py-3 text-left">Reason</th>
                                <th className="px-4 py-3 text-left">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reports.data.map((report: any) => (
                                <tr key={report.id} className="border-t">
                                    <td className="px-4 py-3">
                                        {report.reporter?.name ?? '-'}
                                    </td>
                                    <td className="px-4 py-3">
                                        {report.reportable_type}
                                    </td>
                                    <td className="px-4 py-3">
                                        {report.reason}
                                    </td>
                                    <td className="px-4 py-3">
                                        {report.status}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
}
