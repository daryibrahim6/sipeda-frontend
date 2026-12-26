import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from '@/lib/og-image';

export const alt = 'SIPEDA — Sistem Informasi Pendonoran Darah (proyek mata kuliah)';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const runtime = 'edge';

export default async function Image() {
  return renderOgImage({
    title: 'Sistem Donor Darah',
    description: 'Contoh platform donor darah: jadwal, stok, dan pendaftaran online.',
    badge: 'Proyek mata kuliah',
  });
}
