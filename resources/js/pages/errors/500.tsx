import { ServerCrash } from 'lucide-react';
import ErrorPage from '@/components/error-page';

export default function Error500() {
    return (
        <ErrorPage
            code="500"
            title="Ada masalah pada server"
            description="Kami sedang memperbaiki masalahnya. Silakan coba lagi beberapa saat."
            icon={ServerCrash}
        />
    );
}
