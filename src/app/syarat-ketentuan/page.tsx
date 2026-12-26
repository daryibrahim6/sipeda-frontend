import type { Metadata } from 'next';
import { Scale, AlertTriangle, Users, FileText, Ban, Heart } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Syarat & Ketentuan',
    description: 'Syarat dan ketentuan penggunaan layanan SIPEDA — contoh portal donor darah, proyek mata kuliah.',
};

const sections = [
    {
        icon: FileText,
        title: '1. Penerimaan Ketentuan',
        content: [
            'Dengan mengakses dan menggunakan situs SIPEDA (https://sipeda.vercel.app), Anda menyetujui untuk terikat oleh Syarat & Ketentuan ini. Jika Anda tidak setuju dengan salah satu ketentuan, jangan gunakan layanan ini.',
            'SIPEDA adalah proyek mata kuliah yang dibuat Dary Ibrahim Akram dan tim. Situs ini bukan layanan resmi dan tidak melayani donor darah sungguhan.',
        ],
    },
    {
        icon: Users,
        title: '2. Pengguna Layanan',
        content: [
            'Layanan SIPEDA tersedia untuk:',
            '• Masyarakat umum yang ingin mendaftar donor darah',
            '• Petugas yang mencatat kegiatan donor',
            '• Admin dan superadmin yang mengelola sistem',
            'Setiap pengguna bertanggung jawab atas keakuratan data yang diberikan dan wajib menjaga kerahasiaan kredensial login.',
        ],
    },
    {
        icon: AlertTriangle,
        title: '3. Tanggung Jawab & Disclaimer',
        content: [
            'Stok darah dan jadwal di situs ini hanya contoh, bukan data sungguhan.',
            'SIPEDA tidak bertanggung jawab atas:',
            '• Kerugian akibat keterlambatan atau ketidakakuratan data',
            '• Gangguan akses akibat pemeliharaan sistem atau force majeure',
            '• Tindakan pengguna yang melanggar ketentuan',
            'Untuk kebutuhan darah atau keputusan medis, hubungi rumah sakit atau unit donor darah.',
        ],
    },
    {
        icon: Ban,
        title: '4. Larangan',
        content: [
            'Pengguna dilarang:',
            '• Menggunakan sistem untuk tujuan ilegal atau penipuan',
            '• Mengakses data pengguna lain tanpa otorisasi',
            '• Melakukan peretasan, scraping, atau serangan siber',
            '• Menyebarkan informasi palsu atau menyesatkan',
            '• Mendaftar donor dengan identitas palsu',
            'Pelanggaran dapat mengakibatkan pemblokiran akun dan/atau tindakan hukum sesuai peraturan yang berlaku.',
        ],
    },
    {
        icon: Heart,
        title: '5. Layanan Donor Darah',
        content: [
            'Pendaftaran donor di situs ini hanya contoh alur. Tidak ada kegiatan donor sungguhan di baliknya.',
            'Syarat donor yang ditampilkan mengacu ke ketentuan umum donor darah di Indonesia.',
            'Donor darah bersifat sukarela dan tidak dipungut biaya.',
        ],
    },
    {
        icon: Scale,
        title: '6. Sifat Halaman Ini',
        content: [
            'Halaman ini contoh dari proyek mata kuliah, bukan perjanjian layanan sungguhan.',
        ],
    },
];

export default function SyaratKetentuanPage() {
    return (
        <main id="main">
            <section className="bg-gray-950 text-white py-16">
                <div className="page-container">
                    <p className="text-sm font-bold text-red-400 uppercase tracking-widest mb-2">
                        Legal
                    </p>
                    <h1 className="text-4xl font-extrabold mb-3">Syarat & Ketentuan</h1>
                    <p className="text-gray-400 max-w-xl">
                        Contoh aturan penggunaan SIPEDA, proyek mata kuliah.
                        Berlaku efektif sejak 1 Juni 2026.
                    </p>
                </div>
            </section>

            <div className="page-container py-12">
                <div className="max-w-3xl mx-auto space-y-10">
                    <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-800">
                        <strong>Terakhir diperbarui:</strong> 1 Juni 2026. Dengan menggunakan SIPEDA,
                        Anda menyatakan telah membaca dan menyetujui seluruh syarat & ketentuan ini.
                    </div>

                    {sections.map(s => (
                        <section key={s.title}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
                                    <s.icon className="w-5 h-5 text-red-600" />
                                </div>
                                <h2 className="text-xl font-bold text-gray-900">{s.title}</h2>
                            </div>
                            <div className="space-y-3 text-sm text-gray-600 leading-relaxed pl-2">
                                {s.content.map((c, i) => (
                                    <p key={i}>{c}</p>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </main>
    );
}
