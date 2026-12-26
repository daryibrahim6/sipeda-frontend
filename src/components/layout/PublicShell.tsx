'use client';

import { usePathname } from 'next/navigation';
import { type ReactNode } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import MobileCtaBar from './MobileCtaBar';
import Footer from './Footer';

export function PublicShell({ children }: { children: ReactNode }) {
    const pathname = usePathname();
    const isExcluded = pathname?.startsWith('/admin') || pathname?.startsWith('/petugas') || pathname === '/login';

    if (isExcluded) return <>{children}</>;

    return (
        <div className={`pb-20 md:pb-0 min-h-screen flex flex-col ${
            pathname === '/' ? '' : 'pt-20 sm:pt-24'
        }`}>
            {pathname !== '/' && (
                <p role="note" className="bg-amber-50 border-y border-amber-200 text-amber-900 text-sm text-center px-4 py-2.5">
                    Proyek mata kuliah, bukan layanan resmi. Jangan isi data asli.
                </p>
            )}
            <main className="flex-1">
                <ErrorBoundary>
                    {children}
                </ErrorBoundary>
            </main>
            <Footer />
            <MobileCtaBar />
        </div>
    );
}
