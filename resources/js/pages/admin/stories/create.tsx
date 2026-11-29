import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { StoryForm } from '@/components/story-form';
import admin from '@/routes/admin';

export default function AdminStoryCreate() {
    const { categories } = usePage<{
        categories: { id: number; name: string; slug: string }[];
    }>().props;

    return (
        <>
            <Head title="New Story" />
            <AppPage>
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href={admin.stories.index.url()}>
                        <ArrowLeft className="size-4" /> Kembali ke cerita
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Administrasi"
                    title="Cerita Baru"
                    description="Tambahkan cerita baru atas nama platform."
                    icon={Plus}
                />

                <StoryForm
                    action={admin.stories.store.url()}
                    cancelHref={admin.stories.index.url()}
                    categories={categories}
                    submitLabel="Buat cerita"
                />
            </AppPage>
        </>
    );
}
