import { Head, router, useForm } from '@inertiajs/react';
import { Library, Plus, Trash2 } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { EmptyState } from '@/components/empty-state';
import { FormField } from '@/components/form-field';
import { Input } from '@/components/ui/input';
import { PageHeader } from '@/components/page-header';
import admin from '@/routes/admin';

type Category = { id: number; name: string; slug: string };

export default function AdminCategoriesIndex({
    categories,
}: {
    categories: { data: Category[] };
}) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
    });

    const create = (e: React.FormEvent) => {
        e.preventDefault();
        post(admin.categories.store.url(), {
            onSuccess: () => reset('name'),
        });
    };

    return (
        <>
            <Head title="Categories" />
            <AppPage width="standard">
                <PageHeader
                    eyebrow="Administrasi"
                    title="Kategori"
                    description="Atur kategori agar pembaca lebih mudah menemukan cerita."
                    icon={Library}
                />

                <Card className="mb-6 border-border/70 shadow-sm">
                    <CardContent className="p-5">
                        <form
                            onSubmit={create}
                            className="flex flex-col gap-3 sm:flex-row sm:items-end"
                        >
                            <FormField
                                label="Nama kategori baru"
                                htmlFor="category-name"
                                error={errors.name}
                                className="flex-1"
                            >
                                <Input
                                    id="category-name"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData('name', e.target.value)
                                    }
                                    placeholder="Contoh: Fantasi"
                                />
                            </FormField>
                            <Button
                                type="submit"
                                disabled={processing}
                                className="sm:mb-0"
                            >
                                <Plus className="size-4" /> Tambah kategori
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                {categories.data.length === 0 ? (
                    <EmptyState
                        icon={Library}
                        title="Belum ada kategori"
                        description="Tambahkan kategori pertama untuk mengelompokkan cerita."
                    />
                ) : (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {categories.data.map((category) => (
                            <Card
                                key={category.id}
                                className="border-border/70 shadow-sm transition hover:border-role/40"
                            >
                                <CardContent className="flex items-center justify-between gap-3 p-4">
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold">
                                            {category.name}
                                        </p>
                                        <p className="mt-0.5 text-xs text-muted-foreground">
                                            /{category.slug}
                                        </p>
                                    </div>
                                    <Button
                                        type="button"
                                        variant="ghost"
                                        size="icon"
                                        className="text-destructive hover:text-destructive"
                                        onClick={() =>
                                            router.delete(
                                                admin.categories.destroy.url(
                                                    category.id,
                                                ),
                                            )
                                        }
                                    >
                                        <Trash2 className="size-4" />
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                )}
            </AppPage>
        </>
    );
}
