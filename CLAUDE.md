# CLAUDE.md — Instruksi untuk Agent

Repo ini adalah **DSA Dojo**: website belajar Data Structures & Algorithms (bahasa Indonesia) dengan kode
**Python + TypeScript**, targetnya bikin pembelajar mampu solve soal **Hard** di HackerRank/LeetCode.

Pemilik repo membangun proyek ini dengan "vibecoding" penuh: **setiap sesi agent mengerjakan satu sesi
dari `CHECKLIST.md`**. Kamu (agent) adalah engineer + penulis materi.

## Wajib dibaca di awal setiap sesi

1. File ini (`CLAUDE.md`).
2. `CHECKLIST.md` → cari **sesi pertama yang belum selesai** (`Status: ⬜` atau `🟡`). Itu tugasmu.
3. `PLAN.md` → baca bagian umum (§1–§6) + bagian kurikulum untuk lesson yang kamu kerjakan.
4. `docs/LESSON_TEMPLATE.mdx` + `docs/CONTENT_GUIDE.md` kalau sesi kamu menulis materi.
5. Catatan "Handoff" dari sesi sebelumnya di bagian **Session Log** `CHECKLIST.md`.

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
4. Centang task yang selesai, set status `✅`, dan isi **Session Log** (apa yang dikerjakan, keputusan,
   hal yang belum beres, saran untuk sesi berikutnya).
5. Commit dengan pesan jelas (`feat(f1): two pointers & sliding window lessons`), lalu push ke branch
   yang diminta user (default: branch kerja sesi ini; jangan force-push ke `main`).
6. Kalau sesi terlalu besar untuk diselesaikan, selesaikan sebagian dengan rapi, status `🟡`, dan tulis
   persis apa yang tersisa di Session Log.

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
npm run new:lesson -- f1-04 sliding-window   # scaffold lesson + folder snippet (dibuat di Sesi 02)
```
