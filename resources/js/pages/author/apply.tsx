import { Head, Link, useForm } from '@inertiajs/react';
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
            <div className="mx-auto w-full max-w-2xl px-4 py-8">
                <Link
                    href="/dashboard"
                    className="text-sm text-muted-foreground hover:underline"
                >
                    ← Back
                </Link>
                <h1 className="mt-4 text-2xl font-bold">
                    Apply to become an author
                </h1>

                {application && (
                    <div className="mt-4 rounded-md border p-4 text-sm">
                        <p>
                            Current application status:{' '}
                            <strong>{application.status}</strong>
                        </p>
                        {application.review_notes && (
                            <p className="mt-2 text-muted-foreground">
                                {application.review_notes}
                            </p>
                        )}
                    </div>
                )}

                <form onSubmit={submit} className="mt-6 space-y-4">
                    <div>
                        <label className="block text-sm font-medium">
                            Why do you want to become an author?
                        </label>
                        <textarea
                            value={data.reason}
                            onChange={(e) => setData('reason', e.target.value)}
                            rows={6}
                            className="mt-1 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {errors.reason && (
                            <p className="mt-1 text-xs text-destructive">
                                {errors.reason}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                    >
                        {processing ? 'Submitting...' : 'Submit application'}
                    </button>
                </form>
            </div>
        </>
    );
}
