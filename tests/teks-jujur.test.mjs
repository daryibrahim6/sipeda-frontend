// Situs ini proyek mata kuliah. Test ini menjaga supaya tidak ada lagi teks yang mengaku layanan resmi
// atau nomor telepon yang bisa dihubungi orang yang sedang butuh darah.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const TEKS = /\.(tsx?|mjs|json|html)$/;
function berkas(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = join(dir, e.name);
    return e.isDirectory() ? berkas(p) : TEKS.test(e.name) ? [p] : [];
  });
}
const semua = [...berkas('src'), ...berkas('public')].map((p) => [p, readFileSync(p, 'utf8')]);

function tidakAda(pola) {
  const temuan = semua.flatMap(([p, isi]) =>
    isi.split('\n').flatMap((baris, i) => (pola.test(baris) ? [`${p}:${i + 1}`] : [])),
  );
  assert.deepEqual(temuan, []);
}

test('tidak ada tautan telepon atau WhatsApp ke nomor tertentu', () => tidakAda(/tel:\+?\d|wa\.me\/\d/));
test('tidak ada nomor telepon kontak', () => tidakAda(/0811-?919|628119|0234\)?[- ]?271648|62-?234-?271648/));
test('tidak ada alamat email lembaga', () => tidakAda(/pmi\.indramayu@/));
test('tidak mengaku resmi atau milik PMI Indramayu', () =>
  tidakAda(/[Pp]latform resmi|resmi PMI|PMI (Kabupaten |Kab\. )?Indramayu|PMI KABUPATEN/));
test('tidak diindeks mesin pencari', () => {
  assert.match(readFileSync('src/app/layout.tsx', 'utf8'), /index: false/);
});
