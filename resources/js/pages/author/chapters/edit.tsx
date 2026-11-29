import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import ChapterForm from '@/components/chapter-form';
import { PageHeader } from '@/components/page-header';
import author from '@/routes/author';

export default function AuthorChapterEdit({
    story,
    chapter,
}: {
    story: { id: number; title: string };
    chapter: {
        id: number;
        title: string;
        content: string;
        position: number;
        status: string;
    };
}) {
    const indexUrl = author.stories.chapters.index.url(story.id);

    return (
        <>
            <Head title="Edit Chapter" />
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
                    title="Edit Bab"
                    description={chapter.title}
                    icon={Pencil}
                />

                <ChapterForm
                    action={author.chapters.update.url(chapter.id)}
                    cancelHref={indexUrl}
                    initial={{
                        title: chapter.title,
                        content: chapter.content,
                        position: chapter.position,
                        status: chapter.status,
                    }}
                    submitLabel="Perbarui bab"
                />
            </AppPage>
        </>
    );
}
