import { Compass } from 'lucide-react';
import ErrorPage from '@/components/error-page';

export default function Error404() {
    return (
        <ErrorPage
            code="404"
            title="Halaman tidak ditemukan"
            description="Halaman yang kamu cari tidak ada atau sudah dipindahkan."
            icon={Compass}
        />
    );
}
