import { Link, useForm } from '@inertiajs/react';
import { ListOrdered, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/form-field';
import { Textarea } from '@/components/ui/textarea';

export default function ChapterForm({
    action,
    cancelHref,
    initial,
    submitLabel = 'Simpan bab',
}: {
    action: string;
    cancelHref: string;
    initial?: {
        title?: string;
        content?: string;
        position?: number;
        status?: string;
    };
    submitLabel?: string;
}) {
    const { data, setData, post, processing, errors } = useForm({
        title: initial?.title ?? '',
        content: initial?.content ?? '',
        position: initial?.position ?? 1,
        status: initial?.status ?? 'draft',
        ...(initial ? { _method: 'put' } : {}),
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(action);
    };

    return (
        <form onSubmit={submit} className="space-y-6">
            <Card className="border-border/70 shadow-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <ListOrdered className="size-4 text-role" /> Detail bab
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
                        <FormField
                            label="Judul bab"
                            htmlFor="title"
                            error={errors.title}
                        >
                            <Input
                                id="title"
                                value={data.title}
                                onChange={(e) =>
                                    setData('title', e.target.value)
                                }
                                placeholder="Contoh: Awal perjalanan"
                            />
                        </FormField>
                        <FormField
                            label="Urutan"
                            htmlFor="position"
                            error={errors.position}
                        >
                            <Input
                                id="position"
                                type="number"
                                min={1}
                                value={data.position}
                                onChange={(e) =>
                                    setData('position', Number(e.target.value))
                                }
                            />
                        </FormField>
                    </div>

                    <FormField
                        label="Isi bab"
                        htmlFor="content"
                        error={errors.content}
                    >
                        <Textarea
                            id="content"
                            rows={16}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            placeholder="Tulis isi bab di sini..."
                            className="font-serif leading-relaxed"
                        />
                    </FormField>

                    <FormField
                        label="Status"
                        htmlFor="status"
                        error={errors.status}
                    >
                        <select
                            id="status"
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
                        >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                        </select>
                    </FormField>

                    <div className="flex flex-wrap gap-3 border-t pt-5">
                        <Button type="submit" disabled={processing}>
                            <Save className="size-4" />
                            {processing ? 'Menyimpan...' : submitLabel}
                        </Button>
                        <Button asChild type="button" variant="outline">
                            <Link href={cancelHref}>Batal</Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </form>
    );
}
