# CLAUDE.md — Instruksi untuk Agent

Repo ini adalah **DSA Dojo**: website belajar Data Structures & Algorithms (bahasa Indonesia) dengan kode
**Python + TypeScript**, targetnya bikin pembelajar mampu solve soal **Hard** di HackerRank/LeetCode.

Pemilik repo membangun proyek ini dengan "vibecoding" penuh: **setiap sesi agent mengerjakan satu sesi
dari `CHECKLIST.md`**. Kamu (agent) adalah engineer + penulis materi.

## Wajib dibaca di awal setiap sesi

1. File ini (`CLAUDE.md`).
2. `CHECKLIST.md` → kerjakan sesi yang disebut user; kalau tidak disebut, **sesi pertama yang belum
   selesai** (`⬜`/`🟡`) yang dependensinya sudah ✅. Itu tugasmu.
3. `PLAN.md` → bagian umum (§1–§7), §13 timeline & scope, dan kurikulum (§8) untuk lesson yang kamu kerjakan.
4. `docs/LESSON_TEMPLATE.mdx` + `docs/CONTENT_GUIDE.md` kalau sesi kamu menulis materi.
5. `docs/DESIGN.md` kalau sesi kamu menyentuh UI (komponen, CSS, viz, halaman global).
6. `docs/DEPLOY_HF.md` kalau sesi kamu menyentuh deploy.
7. Log sesi sebelumnya di `docs/log/` (minimal log dependensi sesimu).

Kalau user memberi instruksi lain di chat, instruksi user menang.

## Alur kerja satu sesi

1. Ubah status sesi di `CHECKLIST.md` menjadi `🟡 sedang dikerjakan`.
2. Kerjakan task sesi itu **saja**. Jangan loncat ke sesi berikutnya, jangan refactor besar di luar scope.
   Bug kecil di sesi lama boleh diperbaiki (catat di log).
3. Jalankan quality gate (semua harus lulus):
   ```bash
   npm run check     # astro check + tsc --noEmit
   npm test          # vitest (TS snippets + viz) + pytest (Python snippets)
   npm run lint      # prettier --check + ruff
   npm run build     # build statis harus sukses
   ```
4. Centang task yang selesai, set status `✅` (di bagian sesi + tabel ringkasan), dan tulis log di
   `docs/log/SNN.md` (apa yang dikerjakan, keputusan, yang belum beres, permintaan untuk sesi lain, handoff).
5. Commit dengan pesan jelas (`feat(f1): two pointers & sliding window lessons`), push ke branch sesi
   (lane: `lane/sNN-<slug>`), dan buka PR ke `main` bila user mengizinkan. Jangan force-push ke `main`.
6. Kalau sesi terlalu besar, selesaikan sebagian dengan rapi, status `🟡`, dan tulis persis apa yang
   tersisa di log.
7. Langkah yang hanya bisa dilakukan pemilik (secret, persetujuan desain) ditandai ⛔ dan disebutkan
   jelas di ringkasan akhir sesi.

## Lane paralel (Sesi 05–14)

Beberapa sesi agent berjalan bersamaan. Supaya tidak bentrok saat merge:
- Sentuh hanya folder milik lane-mu: lesson fase-mu, `snippets/fN/`, `snippets/toolkit/<item>/`, viz khusus
  topikmu (`src/components/viz/<Topic>Viz.tsx`, `src/viz/algos/<topic>.ts`), `docs/log/SNN.md`.
- **Jangan** ubah komponen bersama, config, CSS token, atau lesson fase lain. Kalau butuh, tulis di log
  bagian "Permintaan untuk sesi lain" → dikerjakan Sesi 15.
- Di `CHECKLIST.md` ubah hanya bagian sesimu + baris status di tabel ringkasan.

## Target rilis

v1.0 dalam 3–5 hari (`PLAN.md §13`). Prioritaskan **kelengkapan dan kebenaran konten** di atas fitur tambahan.
Visualizer hanya wajib untuk daftar viz prioritas; lesson lain memakai diagram statis yang rapi.

## Aturan teknis

- Stack & arsitektur ada di `PLAN.md §3–§5`. Jangan ganti stack. Kalau benar-benar perlu menyimpang,
  tulis alasan di `PLAN.md §12 Keputusan (ADR)`.
- **Semua kode template ditulis sebagai file di `snippets/`**, bukan diketik langsung di MDX, dan
  **setiap snippet wajib punya test** (Python: `test_*.py`, TS: `*.test.ts`) termasuk edge case
  (array kosong, 1 elemen, duplikat, angka negatif, nilai besar).
- Snippet TS harus lolos `tsc --strict`. Gunakan `export` (komponen `<Snippet>` otomatis menghapus
  kata `export` saat ditampilkan, supaya bisa langsung copy ke LeetCode/HackerRank).
- Snippet harus **self-contained** (tidak import antar-snippet), supaya bisa copy-paste ke judge.
- Python: target 3.11+, hanya standard library (HackerRank tidak punya `sortedcontainers`).
- TypeScript: target ES2022, tanpa library eksternal di snippet.
- Visualizer: logika algoritma = fungsi murni penghasil `frames` di `src/viz/algos/*.ts` (wajib di-test),
  UI di `src/components/viz/*.tsx`. Lihat `PLAN.md §6`.
- Jangan commit file rahasia, `node_modules`, `dist`, `.venv`.

## Aturan desain (ringkas — detail di `docs/DESIGN.md`)

- Ikuti token & spesifikasi di `docs/DESIGN.md §6`. Tidak ada warna, font, atau ukuran hard-coded di luar token.
- Patuhi aturan anti-"AI slop" (`docs/DESIGN.md §5`): tanpa hero + 3 kartu ikon, eyebrow kapital, gradien
  ungu, bayangan besar, emoji di UI, atau slogan kosong.
- Setiap perubahan UI dicek di 375px dan 1280px, terang dan gelap (screenshot Playwright, jangan di-commit).
- Untuk pekerjaan desain gunakan skill `design:design-system`, `design:ux-copy`, `design:design-critique`,
  dan `design:accessibility-review`.

## Aturan konten (ringkas — detail di `docs/CONTENT_GUIDE.md`)

- Bahasa Indonesia santai tapi presisi. Istilah teknis tetap bahasa Inggris (array, stack, two pointers).
- Identifier kode bahasa Inggris; komentar kode boleh bahasa Indonesia, singkat.
- Setiap lesson mengikuti anatomi 8 bagian di `docs/LESSON_TEMPLATE.mdx`.
- **Akurasi > kuantitas.** Klaim kompleksitas harus benar. Jangan mengarang soal: hanya cantumkan soal
  LeetCode/HackerRank yang kamu yakin ada, dengan URL yang benar. Kalau tidak bisa diverifikasi lewat
  network, isi `verified: false` di frontmatter. Lebih baik 4 soal benar daripada 10 soal ngarang.
- Hindari soal LeetCode **premium** (berbayar).

## Perintah penting

```bash
npm install                      # install deps
pip install -r requirements-dev.txt
npm run dev                      # dev server
npm run new:lesson -- f1-04 sliding-window   # scaffold lesson + folder snippet (dibuat di Sesi 03)
```

## Deploy

Push ke `main` → GitHub Actions build lalu upload ke Hugging Face Docker Space `PetaniHandal/ocr-services`
(https://petanihandal-ocr-services.hf.space). Butuh GitHub secret `HF_TOKEN`. Detail: `docs/DEPLOY_HF.md`.
