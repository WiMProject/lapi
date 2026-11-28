import { Head, Link, useForm, usePage } from '@inertiajs/react';
import author from '@/routes/author';

export default function AdminStoryCreate() {
    const { categories } = usePage<{
        categories: { id: number; name: string; slug: string }[];
    }>().props;
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        category_id: '' as string | number,
        synopsis: '',
        content: '',
        cover_image: null as File | null,
        status: 'draft',
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(author.stories.store.url());
    };

    return (
        <>
            <Head title="New Story" />
            <div className="mx-auto w-full max-w-3xl px-4 py-8">
                <Link
                    href={author.stories.index.url()}
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back
                </Link>
                <h1 className="mt-4 text-2xl font-bold">New Story</h1>

                <form
                    onSubmit={submit}
                    className="mt-6 space-y-4"
                    encType="multipart/form-data"
                >
                    <div>
                        <label className="block text-sm font-medium">
                            Title
                        </label>
                        <input
                            type="text"
                            value={data.title}
                            onChange={(e) => setData('title', e.target.value)}
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {errors.title && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.title}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">
                            Category
                        </label>
                        <select
                            value={data.category_id}
                            onChange={(e) =>
                                setData('category_id', e.target.value)
                            }
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                            <option value="">None</option>
                            {categories.map((cat: any) => (
                                <option key={cat.id} value={cat.id}>
                                    {cat.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium">
                            Synopsis
                        </label>
                        <textarea
                            value={data.synopsis}
                            onChange={(e) =>
                                setData('synopsis', e.target.value)
                            }
                            rows={3}
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {errors.synopsis && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.synopsis}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">
                            Content
                        </label>
                        <textarea
                            value={data.content}
                            onChange={(e) => setData('content', e.target.value)}
                            rows={12}
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {errors.content && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.content}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">
                            Cover Image
                        </label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) =>
                                setData(
                                    'cover_image',
                                    e.target.files?.[0] ?? null,
                                )
                            }
                            className="mt-1 w-full text-sm"
                        />
                        {errors.cover_image && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.cover_image}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium">
                            Status
                        </label>
                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                            <option value="draft">Draft</option>
                            <option value="published">Published</option>
                        </select>
                        {errors.status && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.status}
                            </p>
                        )}
                    </div>

                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={processing}
                            className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                        >
                            {processing ? 'Saving...' : 'Create'}
                        </button>
                        <Link
                            href={author.stories.index.url()}
                            className="rounded-md border px-4 py-2 text-sm"
                        >
                            Cancel
                        </Link>
                    </div>
                </form>
            </div>
        </>
    );
}
