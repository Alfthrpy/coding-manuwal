# Sesi 04 (bagian VIZ FRAMEWORK) — 2026-12-03

Branch `s04-viz`. Bagian lain Sesi 04 (lesson f1-03, ProblemList, LessonDone, PageTitle, Sidebar, snippet) dikerjakan
paralel di branch lain; status Sesi 04 di CHECKLIST sengaja tidak diubah (hanya baris viz).

## Dikerjakan

- `src/viz/types.ts`: `Status`, `Frame<S>` generik (`state`, `message`, `line?`, `vars?`, `question?`), `Question`, tipe data
  per view (`ArrayData`, `StackData`, `GridData`, `TableData`, `TreeData`, `GraphData`).
- `src/viz/helpers.ts` + `helpers.test.ts`: parsing input (`parseNumberList`, `parseInteger`), `placePointers`, `keyTarget`,
  `tween`/easing, `changedVars`, `layoutBinaryTree`, `midpoint`, `makeGrid`, label aksesibel.
- `src/viz/algos/twoPointers.ts` + `twoPointers.test.ts` (11 tes: kasus acuan DESIGN, tak ketemu, kosong/1 elemen, duplikat,
  negatif, nilai besar, konsistensi pertanyaan, 300 input acak vs brute force).
- `src/components/viz/`: `Player.tsx`, `ArrayView`, `StackView`, `GridView`, `TableView`, `TreeView`, `GraphView`,
  `TwoPointersViz.tsx` (viz acuan), `VizDemos.tsx` (demo), `viz.css` (hanya token).
- `src/pages/dev/viz.astro` (`/dev/viz/`, tidak di sidebar): TwoPointersViz (ringkas dan Detail terbuka) + demo tiap view.
- `docs/LESSON_TEMPLATE.mdx`: blok API viz di bagian Visualisasi.

## Keputusan

- Mengikuti DESIGN §6.11: bawaan hanya visual + mundur/putar/maju + satu kalimat. Tombol "Detail" membuka ke langkah
  pertama/terakhir, scrubber, kecepatan, "Tebak dulu" (mati bawaan), legenda (hanya 2-3 status yang dipakai, bahasa awam:
  "sedang dicek", "dibuang", "jawaban"), variabel, kode berbaris sorot, dan form input.
- Gerak bermakna: pointer meluncur (transisi `left`), garis rentang melebar/menyempit, sel aktif/selesai "pop",
  elemen dibuang memudar + dicoret + arsir, nilai variabel bergulir (tween) dan berkedip, pesan fade-in, camera-scroll
  ke pointer bila array lebih lebar dari panggung. `prefers-reduced-motion`: semua transisi/animasi dimatikan (CSS) dan
  tween dilewati. Ini menyimpang dari §6.3 ("posisi tidak dianimasikan") sesuai §6.11.
- Kandidat (isi hijau) tidak dipakai di Two Pointers: rentang kandidat digambar sebagai garis hijau di bawah sel supaya
  kalimat visual tetap tenang; status `kandidat` tetap tersedia untuk view lain.
- `Frame` generik memakai `state: S` (bukan `array/pointers` datar seperti contoh PLAN §6) agar satu Player melayani semua view.
- Keyboard hanya di dalam elemen viz (`onKeyDown` + `tabIndex=0`), mengabaikan input/select dan Spasi pada tombol.
- Pointer yang menumpuk di indeks sama ditumpuk bertingkat (`placePointers`).
- Geometri (tinggi baris pointer `--vz-ptr-h`, durasi `--vz-glide`) adalah variabel lokal di `.vz`, bukan token global.

## Temuan critique (diri sendiri + design-critique) dan perbaikan

- Bug nyata: Starlight memberi `margin-top` pada saudara berurutan di `.sl-markdown-content`, sehingga pointer/kolom
  bergeser 16px. Diperbaiki dengan reset `.vz.vz * { margin-block-start: 0 }`. **Lane lain: viz harus tetap memakai class `vz-*`.**
- Tanda ✓ menimpa angka di sel grid 24px: disembunyikan di mobile (angka + warna + hijau tetap).
- Layout pointer lebih rapat setelah baris pointer dibuat tinggi tetap `lv × 1.75rem`.

## Verifikasi

- Playwright 375 dan 1280, gelap dan terang: scroll horizontal halaman 0, tanpa error konsol; maju/mundur/putar/jeda,
  Home/ArrowRight saat fokus, buka Detail, nyalakan Tebak dulu dan pertanyaan muncul: bekerja. Screenshot tidak di-commit.
- Gate: `npm run check`, `npm test`, `npm run lint`, `npm run build` (lihat laporan akhir).

## Belum / sisa

- Mode reduced-motion hanya diuji lewat CSS (belum emulasi Playwright `reducedMotion`).
- Panel Detail di desktop bertumpuk satu kolom (DESIGN §6.6 butuh 2 kolom kode+variabel); sengaja ringkas dulu.
- Tidak ada ChartView (Big-O), itu milik lane f0-01 / Sesi 05 (perlu view baru: catat bila dibutuhkan).
- Demo view di `VizDemos.tsx` memakai frame tulis tangan; bukan algoritma teruji (hanya demo visual).
- Unit test komponen React tidak ada (vitest environment node); logika ada di helper yang teruji.

## Permintaan untuk sesi lain

- Lesson f1-03 (agent lain): impor `TwoPointersViz` dengan `client:visible` (sudah di LESSON_TEMPLATE).
- Sesi 15: pertimbangkan layout dua kolom Detail dan emulasi reduced-motion di tes visual.
