import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, PenLine, Send, Sparkles } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { FormField } from '@/components/form-field';
import { PageHeader } from '@/components/page-header';
import { StatusBadge } from '@/components/status-badge';
import { Textarea } from '@/components/ui/textarea';
import author from '@/routes/author';

export default function AuthorApply({ application }: { application: any }) {
    const { data, setData, post, processing, errors } = useForm({ reason: '' });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(author.apply.store.url());
    };

    return (
        <>
            <Head title="Apply to become author" />
            <AppPage width="narrow">
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href="/dashboard">
                        <ArrowLeft className="size-4" /> Kembali ke dashboard
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Bergabung sebagai penulis"
                    title="Jadi Penulis LAPI"
                    description="Ceritamu layak dibaca. Ajukan permohonan untuk mulai menerbitkan karya di LAPI."
                    icon={PenLine}
                />

                {application && (
                    <Card className="mb-6 border-role/25 bg-role-soft/60 shadow-sm">
                        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-5">
                            <div>
                                <p className="text-sm font-semibold">
                                    Pengajuan kamu
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {application.review_notes ??
                                        'Sedang kami tinjau. Cek kembali nanti ya.'}
                                </p>
                            </div>
                            <StatusBadge status={application.status} />
                        </CardContent>
                    </Card>
                )}

                <Card className="border-border/70 shadow-sm">
                    <CardContent className="p-6">
                        <div className="mb-5 flex items-center gap-2 text-sm font-medium">
                            <Sparkles className="size-4 text-role" />
                            Ceritakan sedikit tentang dirimu
                        </div>
                        <form onSubmit={submit} className="space-y-5">
                            <FormField
                                label="Mengapa kamu ingin menjadi penulis?"
                                htmlFor="reason"
                                error={errors.reason}
                                hint="Ceritakan pengalaman menulis atau ide cerita yang ingin kamu bagikan."
                            >
                                <Textarea
                                    id="reason"
                                    rows={7}
                                    value={data.reason}
                                    onChange={(e) =>
                                        setData('reason', e.target.value)
                                    }
                                    placeholder="Tulis alasanmu di sini..."
                                />
                            </FormField>
                            <Button type="submit" disabled={processing}>
                                <Send className="size-4" />
                                {processing ? 'Mengirim...' : 'Kirim pengajuan'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </AppPage>
        </>
    );
}
