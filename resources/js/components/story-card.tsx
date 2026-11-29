import { Link } from '@inertiajs/react';
import { BookOpen, CalendarDays } from 'lucide-react';
import stories from '@/routes/stories';

export type StoryCardData = {
    id: number;
    title: string;
    slug: string;
    synopsis?: string | null;
    cover_image?: string | null;
    published_at?: string | null;
    category?: { id: number; name: string; slug: string } | null;
    author?: { id: number; name: string } | null;
};

export function StoryCard({ story }: { story: StoryCardData }) {
    return (
        <Link
            href={stories.show.url(story.slug)}
            className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-role/40 hover:shadow-lg"
        >
            <div className="relative h-44 overflow-hidden bg-muted">
                {story.cover_image ? (
                    <img
                        src={`/storage/${story.cover_image}`}
                        alt={story.title}
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex size-full items-center justify-center bg-[linear-gradient(135deg,var(--role-soft),var(--background))] text-role/50">
                        <BookOpen className="size-10" />
                    </div>
                )}
                {story.category && (
                    <span className="absolute top-3 left-3 rounded-full bg-background/90 px-2.5 py-1 text-[11px] font-medium shadow-sm backdrop-blur">
                        {story.category.name}
                    </span>
                )}
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="line-clamp-2 text-base leading-snug font-semibold transition group-hover:text-role">
                    {story.title}
                </h3>
                {story.synopsis && (
                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {story.synopsis}
                    </p>
                )}
                <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-1 pt-4 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground/80">
                        {story.author?.name ?? 'Unknown'}
                    </span>
                    {story.published_at && (
                        <span className="inline-flex items-center gap-1">
                            <CalendarDays className="size-3" />
                            {new Date(story.published_at).toLocaleDateString()}
                        </span>
                    )}
                </div>
            </div>
        </Link>
    );
}
