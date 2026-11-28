import { Head, router } from '@inertiajs/react';
import admin from '@/routes/admin';

export default function AdminCategoriesIndex({
    categories,
}: {
    categories: any;
}) {
    const create = () => {
        const name = prompt('Category name?');
        if (!name) return;
        router.post(admin.categories.store.url(), { name });
    };

    return (
        <>
            <Head title="Categories" />
            <div className="mx-auto w-full max-w-4xl px-4 py-8">
                <div className="mb-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">Categories</h1>
                    <button
                        onClick={create}
                        className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground"
                    >
                        New Category
                    </button>
                </div>
                <ul className="space-y-2">
                    {categories.data.map((cat: any) => (
                        <li
                            key={cat.id}
                            className="flex items-center justify-between rounded-md border p-3"
                        >
                            <span>{cat.name}</span>
                            <button
                                onClick={() =>
                                    router.delete(
                                        admin.categories.destroy.url(cat.id),
                                    )
                                }
                                className="text-xs text-destructive hover:underline"
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </>
    );
}
