import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Shield } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Hapus Data',
    description: 'Cara meminta penghapusan data di SIPEDA, proyek mata kuliah.',
};

export default function HapusDataPage() {
    return (
        <main id="main">
            <section className="bg-gray-950 text-white py-16">
                <div className="page-container">
                    <p className="text-sm font-bold text-red-400 uppercase tracking-widest mb-2">Privasi Data</p>
                    <h1 className="text-4xl font-extrabold mb-3">Hapus Data Pribadi</h1>
                    <p className="text-gray-400 max-w-xl">
                        SIPEDA adalah proyek mata kuliah, jadi jangan mengisi data asli di situs ini.
                    </p>
                </div>
            </section>

            <div className="page-container py-12">
                <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-gray-200 p-8">
                    <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-5">
                        <Shield className="w-6 h-6 text-blue-600" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-3">Pernah mengisi data asli?</h2>
                    <p className="text-sm text-gray-600 leading-relaxed mb-6">
                        Kirim email ke pembuat dengan nama atau kode registrasi yang pernah dipakai. Datanya akan dihapus.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3">
                        <a href="mailto:daryibrahimakram@gmail.com?subject=Hapus%20data%20SIPEDA"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white font-semibold rounded-xl hover:bg-red-700 transition-colors">
                            <Mail className="w-4 h-4" />
                            Kirim email
                        </a>
                        <Link href="/"
                            className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-gray-200 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors">
                            <ArrowLeft className="w-4 h-4" />
                            Ke beranda
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
