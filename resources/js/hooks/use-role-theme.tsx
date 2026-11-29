import { usePage } from '@inertiajs/react';
import { useEffect } from 'react';
import { normalizeRole, type Role } from '@/lib/role-theme';

/**
 * Applies the active user's role to the document so shared components can
 * switch accents, labels and navigation without each page reimplementing it.
 */
export function useRoleTheme(): Role {
    const { auth } = usePage().props as {
        auth?: { user?: { role?: string } | null } | null;
    };
    const role = normalizeRole(auth?.user?.role);

    useEffect(() => {
        document.documentElement.dataset.role = role;

        return () => {
            delete document.documentElement.dataset.role;
        };
    }, [role]);

    return role;
}
