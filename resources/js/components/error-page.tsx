import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Home } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function ErrorPage({
    code,
    title,
    description,
    icon: Icon,
}: {
    code: string;
    title: string;
    description: string;
    icon: LucideIcon;
}) {
    return (
        <>
            <Head title={`${code} - ${title}`} />
            <div className="relative isolate flex min-h-screen items-center justify-center overflow-hidden px-4">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,var(--role-soft),transparent_65%)]"
                />
                <Card className="w-full max-w-lg border-border/70 text-center shadow-lg">
                    <CardContent className="p-8 sm:p-10">
                        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-role-soft text-role">
                            <Icon className="size-7" />
                        </div>
                        <p className="mt-6 text-6xl font-bold tracking-tight text-role">
                            {code}
                        </p>
                        <h1 className="mt-2 text-xl font-semibold">{title}</h1>
                        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
                            {description}
                        </p>
                        <div className="mt-7 flex flex-wrap justify-center gap-3">
                            <Button asChild>
                                <Link href="/">
                                    <Home className="size-4" /> Ke beranda
                                </Link>
                            </Button>
                            <Button
                                type="button"
                                variant="outline"
                                onClick={() => window.history.back()}
                            >
                                <ArrowLeft className="size-4" /> Kembali
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </>
    );
}
