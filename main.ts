// DompetKeluarga — program penyerahan entri (Node 22, pustaka standar saja).
//
// Situs anggaran rumah tangga tinggal di app/ sebagai berkas statis biasa:
// index.html, CSS, dan modul JavaScript tanpa langkah build dan tanpa
// permintaan jaringan. Program ini menyalin app/ beserta screenshots/ ke
// direktori keluaran, lalu menulis dossier.json di sana memakai buildDossier
// dari vendor/makefun-frontend.ts. Berkas vendor itu salinan dari kit dan
// tidak diubah: pemeriksa mengharuskan dossier.json sama persis dengan yang
// ditulis salinan pustaka miliknya sendiri.
//
// Di luar kontainer penilai, MAKEFUN_OUTPUT_DIR menggantikan /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gagal cepat dengan pesan yang jelas bila berkas wajib tidak ada,
// daripada membiarkan salinan atau buildDossier gagal di tengah jalan.
if (!existsSync(join(repoDir, 'app', 'index.html'))) {
  throw new Error('main.ts: app/index.html tidak ditemukan di repo ini');
}
if (!existsSync(join(repoDir, 'screenshots'))) {
  throw new Error('main.ts: screenshots/ tidak ditemukan di repo ini');
}

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsOut = join(outputDir, 'screenshots');
mkdirSync(shotsOut, { recursive: true });
cpSync(join(repoDir, 'screenshots'), shotsOut, { recursive: true });

// Batas yang sama dengan yang dipakai pemeriksa gerbang: paling banyak
// 4 tangkapan layar @ 256 KiB, app/ paling banyak 993 entri dan 16 MiB,
// dan teks dossier paling banyak 160 KiB.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
