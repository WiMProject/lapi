import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Pencil } from 'lucide-react';
import { AppPage } from '@/components/app-page';
import { Button } from '@/components/ui/button';
import { PageHeader } from '@/components/page-header';
import { StoryForm } from '@/components/story-form';
import admin from '@/routes/admin';

type Story = {
    id: number;
    title: string;
    slug: string;
    category_id: number | null;
    synopsis: string | null;
    content: string;
    cover_image: string | null;
    status: string;
};

export default function AdminStoryEdit({
    story,
    categories,
}: {
    story: Story;
    categories: { id: number; name: string; slug: string }[];
}) {
    return (
        <>
            <Head title={`Edit: ${story.title}`} />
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
                    title="Edit Cerita"
                    description={story.title}
                    icon={Pencil}
                />

                <StoryForm
                    action={admin.stories.update.url(story.id)}
                    cancelHref={admin.stories.index.url()}
                    categories={categories}
                    existingCover={story.cover_image}
                    initial={{
                        title: story.title,
                        category_id: story.category_id ?? '',
                        synopsis: story.synopsis ?? '',
                        content: story.content,
                        status: story.status,
                    }}
                    submitLabel="Perbarui cerita"
                />
            </AppPage>
        </>
    );
}
