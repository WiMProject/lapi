import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { StoryForm } from '@/components/story-form';
import author from '@/routes/author';

export default function AuthorStoryCreate() {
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
                    <Link href={author.stories.index.url()}>
                        <ArrowLeft className="size-4" /> Kembali ke cerita
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Author studio"
                    title="Cerita Baru"
                    description="Tulis judul, sinopsis, dan isi cerita. Kamu bisa menyimpannya sebagai draf dulu."
                    icon={Plus}
                />

                <StoryForm
                    action={author.stories.store.url()}
                    cancelHref={author.stories.index.url()}
                    categories={categories}
                    submitLabel="Buat cerita"
                />
            </AppPage>
        </>
    );
}
