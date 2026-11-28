import { Head, Link, useForm } from '@inertiajs/react';
import author from '@/routes/author';

export default function AuthorChapterEdit({
    story,
    chapter,
}: {
    story: any;
    chapter: any;
}) {
    const { data, setData, post, processing, errors } = useForm({
        _method: 'put',
        title: chapter.title,
        content: chapter.content,
        position: chapter.position,
        status: chapter.status,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(author.chapters.update.url(chapter.id));
    };

    return (
        <>
            <Head title="Edit Chapter" />
            <div className="mx-auto w-full max-w-3xl px-4 py-8">
                <Link
                    href={author.stories.chapters.index.url(story.id)}
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back
                </Link>
                <h1 className="mt-4 text-2xl font-bold">Edit Chapter</h1>
                <form onSubmit={submit} className="mt-6 space-y-4">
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
                            Position
                        </label>
                        <input
                            type="number"
                            value={data.position}
                            onChange={(e) =>
                                setData('position', Number(e.target.value))
                            }
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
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
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                    >
                        {processing ? 'Saving...' : 'Update'}
                    </button>
                </form>
            </div>
        </>
    );
}
