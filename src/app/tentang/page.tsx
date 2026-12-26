import type { Metadata } from 'next';
import { Droplets, MapPin, Mail, Clock, Users, Heart, Shield } from 'lucide-react';
import Link from 'next/link';
import { getStats } from '@/lib/api';

export const revalidate = 300; // revalidate setiap 5 menit

export const metadata: Metadata = {
  title: 'Tentang SIPEDA',
  description: 'Tentang Sistem Informasi Pendonoran Darah (SIPEDA) — proyek mata kuliah, contoh platform donor darah.',
};

const milestones = [
  { year: '2025', event: 'Juni: SIPEDA mulai dikerjakan sebagai proyek mata kuliah oleh tim empat orang' },
  { year: '2026', event: 'Mei: purwarupa selesai dan dipresentasikan ke dosen' },
];

const values = [
  {
    icon: Heart,
    title: 'Kemanusiaan',
    desc: 'Donor darah adalah tindakan kemanusiaan tertinggi. SIPEDA hadir untuk memudahkan aksi mulia ini.',
  },
  {
    icon: Shield,
    title: 'Transparansi',
    desc: 'Informasi stok darah, jadwal, dan lokasi tersedia secara real-time dan dapat diakses publik.',
  },
  {
    icon: Users,
    title: 'Inklusif',
    desc: 'Platform dirancang untuk semua kalangan — dari pendonor baru hingga pendonor rutin.',
  },
];

const team = [
  { name: 'Dary Ibrahim Akram', role: 'Full Stack Developer', initial: 'DI' },
  { name: 'Bunga Purwaningsih', role: 'UI/UX Designer', initial: 'BP' },
  { name: 'Chairani Nayu Nainggolan', role: 'Backend Developer', initial: 'CN' },
  { name: 'Muhammad Rijal Marzuq', role: 'Database & DevOps', initial: 'RM' },
];

export default async function TentangPage() {
  const stats = await getStats().catch(() => ({ total_stok: 0, lokasi_aktif: 0, jadwal_aktif: 0, total_stok_kritis: 0 }));
  return (
    <main id="main">

        {/* ── Hero ── */}
        <section className="bg-gray-950 text-white py-20">
          <div className="page-container">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 text-xs font-medium mb-6 text-gray-300">
                <Droplets className="w-3.5 h-3.5 text-red-400" />
                Proyek mata kuliah
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-4">
                Tentang <span className="text-red-400">SIPEDA</span>
              </h1>
              <p className="text-lg text-[var(--color-text-muted)] leading-relaxed">
                Contoh platform yang menghubungkan pendonor, penerima darah, dan fasilitas
                kesehatan. Situs ini bukan layanan resmi dan datanya bukan data sungguhan.
              </p>
            </div>
          </div>
        </section>

        {/* ── Tentang Platform ── */}
        <section className="py-20 bg-[var(--color-section-alt)]">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-2">
                  Tentang Platform
                </p>
                <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-4">
                  Mengapa SIPEDA Dibuat?
                </h2>
                <div className="prose prose-gray max-w-none text-[var(--color-text-secondary)] space-y-4">
                  <p>
                    SIPEDA dibuat untuk tugas mata kuliah. Masalah yang diambil: calon pendonor
                    sulit menemukan jadwal donor, dan pencatatan stok darah sering masih manual.
                  </p>
                  <p>
                    Purwarupa ini mencakup pencarian lokasi, pengecekan stok, pendaftaran jadwal,
                    dan pemantauan data oleh admin.
                  </p>
                  <p>
                    Kodenya bisa dibaca di GitHub, repo sipeda-frontend.
                  </p>
                </div>
              </div>

              {/* Stats visual */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: `${stats.lokasi_aktif}`, label: 'Lokasi Aktif', icon: MapPin },
                  { value: `${stats.total_stok}+`, label: 'Stok Kantong Darah', icon: Droplets },
                  { value: '24/7', label: 'Akses Informasi', icon: Clock },
                  { value: `${stats.jadwal_aktif}`, label: 'Jadwal Aktif Bulan Ini', icon: Users },
                ].map(item => (
                  <div key={item.label}
                    className="bg-[var(--color-section-alt)] rounded-2xl border border-[var(--color-border-muted)] p-6 flex flex-col gap-3 hover:shadow-md transition-all">
                    <div className="w-10 h-10 bg-[var(--color-primary-subtle)] rounded-xl flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-[var(--color-primary)]" />
                    </div>
                    <div className="text-3xl font-bold text-[var(--color-text-primary)]">{item.value}</div>
                    <div className="text-sm text-[var(--color-text-muted)]">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Nilai ── */}
        <section className="py-20 bg-[var(--color-section-alt)]">
          <div className="page-container">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-2">
                Nilai Kami
              </p>
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">Apa yang Kami Percaya</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map(v => (
                <div key={v.title}
                  className="bg-white rounded-2xl border border-[var(--color-border-muted)] shadow-[var(--shadow-card)] p-8 text-center hover:shadow-md active:scale-[0.98] transition-all">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-[var(--color-primary-subtle)] rounded-2xl mb-5">
                    <v.icon className="w-7 h-7 text-[var(--color-primary)]" />
                  </div>
                  <h3 className="text-lg font-bold text-[var(--color-text-primary)] mb-2">{v.title}</h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Timeline ── */}
        <section className="py-20 bg-[var(--color-section-alt)]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-2">
                Perjalanan
              </p>
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">Milestone SIPEDA</h2>
            </div>
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-200" />
              <div className="space-y-8">
                {milestones.map((m, i) => (
                  <div key={i} className="flex gap-6 pl-10 relative">
                    <div className="absolute left-0 top-1 w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {i + 1}
                    </div>
                    <div>
                      <div className="text-sm font-bold text-[var(--color-primary)] mb-1">{m.year}</div>
                      <p className="text-[var(--color-text-secondary)] leading-relaxed">{m.event}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Tim ── */}
        <section className="py-20 bg-[var(--color-section-alt)]">
          <div className="page-container">
            <div className="text-center mb-14">
              <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-2">
                Tim
              </p>
              <h2 className="text-3xl font-bold text-[var(--color-text-primary)]">Di Balik SIPEDA</h2>
            </div>
            <div className="flex flex-wrap justify-center gap-6">
              {team.map(member => (
                <div key={member.name}
                  className="bg-white rounded-2xl border border-[var(--color-border-muted)] shadow-[var(--shadow-card)] p-6 text-center w-56 hover:shadow-md transition-shadow">
                  <div className="w-16 h-16 bg-red-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                    {member.initial}
                  </div>
                  <div className="font-semibold text-[var(--color-text-primary)] text-sm leading-snug">{member.name}</div>
                  <div className="text-xs text-[var(--color-text-muted)] mt-1">{member.role}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Kontak ── */}
        <section className="py-20 bg-[var(--color-section-alt)]">
          <div className="page-container">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <p className="text-sm font-semibold text-[var(--color-primary)] uppercase tracking-widest mb-2">
                  Kontak
                </p>
                <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-6">Hubungi Pembuat</h2>
                <div className="space-y-4">
                  {[
                    { icon: Users, label: 'Pembuat', value: 'Dary Ibrahim Akram dan tim' },
                    { icon: Mail, label: 'Email', value: 'daryibrahimakram@gmail.com' },
                  ].map(item => (
                    <div key={item.label} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-[var(--color-primary-subtle)] rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5">
                        <item.icon className="w-4.5 h-4.5 text-[var(--color-primary)]" />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-[var(--color-text-muted)] uppercase tracking-wide mb-0.5">{item.label}</div>
                        <div className="text-[var(--color-text-secondary)] font-medium">{item.value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA cards */}
              <div className="space-y-4">
                <div className="bg-red-600 rounded-2xl p-6 text-white">
                  <Droplets className="w-8 h-8 mb-4 text-red-200" />
                  <h3 className="text-xl font-bold mb-2">Siap Mendonor?</h3>
                  <p className="text-red-100 text-sm mb-4">
                    Coba alur pendaftarannya dari halaman jadwal.
                  </p>
                  <Link href="/jadwal"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-red-700 font-semibold rounded-xl hover:bg-red-50 transition-colors text-sm">
                    Lihat Jadwal
                  </Link>
                </div>
                <div className="bg-[var(--color-section-alt)] rounded-2xl border border-[var(--color-border-muted)] p-6">
                  <MapPin className="w-8 h-8 mb-4 text-[var(--color-text-muted)]" />
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Temukan Lokasi Terdekat</h3>
                  <p className="text-[var(--color-text-muted)] text-sm mb-4">
                    Gunakan peta interaktif untuk menemukan lokasi donor dan cek ketersediaan stok darah.
                  </p>
                  <Link href="/peta"
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 text-white font-semibold rounded-xl hover:bg-gray-800 transition-colors text-sm">
                    Buka Peta
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>
  );
}
