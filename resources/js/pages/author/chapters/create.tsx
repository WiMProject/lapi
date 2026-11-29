import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Plus } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import ChapterForm from '@/components/chapter-form';
import { PageHeader } from '@/components/page-header';
import author from '@/routes/author';

export default function AuthorChapterCreate({
    story,
}: {
    story: { id: number; title: string };
}) {
    const indexUrl = author.stories.chapters.index.url(story.id);

    return (
        <>
            <Head title="New Chapter" />
            <AppPage width="narrow">
                <Button
                    asChild
                    variant="ghost"
                    size="sm"
                    className="mb-5 -ml-2"
                >
                    <Link href={indexUrl}>
                        <ArrowLeft className="size-4" /> Kembali ke daftar bab
                    </Link>
                </Button>

                <PageHeader
                    eyebrow="Author studio"
                    title="Bab Baru"
                    description={story.title}
                    icon={Plus}
                />

                <ChapterForm
                    action={author.stories.chapters.store.url(story.id)}
                    cancelHref={indexUrl}
                    submitLabel="Tambah bab"
                />
            </AppPage>
        </>
    );
}
