import { Link, useForm } from '@inertiajs/react';
import { BookOpen, ImageIcon, Info, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { FormField } from '@/components/form-field';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';

export type StoryFormValues = {
    title: string;
    category_id: string | number;
    synopsis: string;
    content: string;
    cover_image: File | null;
    status: string;
    remove_cover?: boolean;
};

type Category = { id: number; name: string; slug: string };

type Props = {
    action: string;
    cancelHref: string;
    categories: Category[];
    initial?: Partial<StoryFormValues>;
    existingCover?: string | null;
    submitLabel?: string;
};

const inputClass = 'w-full';
const selectClass =
    'h-10 w-full rounded-md border border-input bg-background px-3 text-sm shadow-sm transition focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 outline-none';

export function StoryForm({
    action,
    cancelHref,
    categories,
    initial,
    existingCover,
    submitLabel = 'Simpan cerita',
}: Props) {
    const isEdit = Boolean(existingCover !== undefined);
    const { data, setData, post, processing, errors } =
        useForm<StoryFormValues>({
            title: initial?.title ?? '',
            category_id: initial?.category_id ?? '',
            synopsis: initial?.synopsis ?? '',
            content: initial?.content ?? '',
            cover_image: null,
            status: initial?.status ?? 'draft',
            ...(isEdit
                ? { _method: 'put' as unknown as string, remove_cover: false }
                : {}),
        });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(action);
    };

    return (
        <form
            onSubmit={submit}
            encType="multipart/form-data"
            className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_260px]"
        >
            <Card className="border-border/70 shadow-sm">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                        <BookOpen className="size-4 text-role" /> Detail cerita
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-5">
                    <FormField
                        label="Judul"
                        htmlFor="title"
                        error={errors.title}
                    >
                        <Input
                            id="title"
                            className={inputClass}
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            placeholder="Judul cerita"
                        />
                    </FormField>

                    <div className="grid gap-5 sm:grid-cols-2">
                        <FormField label="Kategori" htmlFor="category">
                            <select
                                id="category"
                                value={data.category_id}
                                onChange={(e) =>
                                    setData('category_id', e.target.value)
                                }
                                className={selectClass}
                            >
                                <option value="">Tanpa kategori</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                        </FormField>

                        <FormField
                            label="Status"
                            htmlFor="status"
                            error={errors.status}
                        >
                            <select
                                id="status"
                                value={data.status}
                                onChange={(e) =>
                                    setData('status', e.target.value)
                                }
                                className={selectClass}
                            >
                                <option value="draft">Draft</option>
                                <option value="published">Published</option>
                            </select>
                        </FormField>
                    </div>

                    <FormField
                        label="Sinopsis"
                        htmlFor="synopsis"
                        error={errors.synopsis}
                        hint="Ringkasan singkat yang tampil di kartu cerita."
                    >
                        <Textarea
                            id="synopsis"
                            rows={3}
                            value={data.synopsis}
                            onChange={(e) =>
                                setData('synopsis', e.target.value)
                            }
                            placeholder="Tulis sinopsis menarik..."
                        />
                    </FormField>

                    <FormField
                        label="Konten"
                        htmlFor="content"
                        error={errors.content}
                    >
                        <Textarea
                            id="content"
                            rows={14}
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            placeholder="Mulai tulis ceritamu di sini..."
                            className="font-serif leading-relaxed"
                        />
                    </FormField>

                    <div className="flex flex-wrap items-center gap-3 border-t pt-5">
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

            <div className="space-y-4">
                <Card className="border-border/70 shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base">
                            <ImageIcon className="size-4 text-role" /> Sampul
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        {existingCover && !data.remove_cover && (
                            <img
                                src={`/storage/${existingCover}`}
                                alt={data.title}
                                className="h-36 w-full rounded-lg object-cover"
                            />
                        )}
                        <Input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData(
                                    'cover_image',
                                    e.target.files?.[0] ?? null,
                                )
                            }
                            className="text-xs"
                        />
                        {errors.cover_image && (
                            <p className="text-xs text-destructive">
                                {errors.cover_image}
                            </p>
                        )}
                        {existingCover && (
                            <label className="flex items-center gap-2 text-xs text-muted-foreground">
                                <input
                                    type="checkbox"
                                    checked={data.remove_cover ?? false}
                                    onChange={(e) =>
                                        setData(
                                            'remove_cover',
                                            e.target.checked,
                                        )
                                    }
                                    className="size-4 accent-[var(--role)]"
                                />
                                Hapus sampul saat ini
                            </label>
                        )}
                    </CardContent>
                </Card>

                <Card
                    className={cn('border-role/20 bg-role-soft/60 shadow-sm')}
                >
                    <CardContent className="flex gap-3 p-4">
                        <Info className="mt-0.5 size-4 shrink-0 text-role" />
                        <p className="text-xs leading-relaxed text-role-ink">
                            Cerita berstatus <strong>draft</strong> hanya bisa
                            dilihat olehmu. Pilih <strong>published</strong>{' '}
                            agar pembaca dapat menemukannya.
                        </p>
                    </CardContent>
                </Card>
            </div>
        </form>
    );
}
