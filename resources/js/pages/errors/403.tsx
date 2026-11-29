import { ShieldAlert } from 'lucide-react';
import ErrorPage from '@/components/error-page';

export default function Error403() {
    return (
        <ErrorPage
            code="403"
            title="Akses ditolak"
            description="Kamu tidak memiliki izin untuk membuka halaman ini. Coba kembali ke beranda atau hubungi administrator."
            icon={ShieldAlert}
        />
    );
}
