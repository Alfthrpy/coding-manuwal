# Sesi 04 (bagian lesson acuan + komponen progres) — 2026-12-03

Branch `s04-lesson`. Viz framework dan `TwoPointersViz` dikerjakan paralel di branch lain.

## Dikerjakan

- `ProblemList.tsx` (island): urut Easy ke Hard, checkbox per soal tersimpan lewat `progress.ts`, ringkasan "3 dari 6
  dicentang." (`role=status`), tautan "Buka" dengan `aria-label` jelas dan `rel=noopener`, target sentuh 44px.
  Bila semua soal `verified: false`, satu catatan di atas daftar (bukan lencana di tiap baris); campuran: lencana per baris.
- `LessonDone.tsx`: "Tandai lesson selesai" / "Lesson F1·03 selesai." + "Batalkan"; sinkron antar island lewat store.
- `src/lib/problems.ts`, `lessonCode.ts`, `useProgress.ts`, `progressDom.ts` + test (vitest) untuk logika murni.
- Override `PageTitle`: header "stasiun" untuk halaman ber-frontmatter `lesson` (kode oranye F1·03, H1, satu baris meta,
  strip fase: satu kotak per lesson fase itu, lesson ini bercincin, selesai terisi hijau + ✓). Halaman lain: H1 biasa.
- Override `Sidebar`: membungkus Sidebar bawaan; skrip kecil menambah penanda `✓` (selesai) / `→` (berikutnya) pada
  tautan lesson, dengan teks sr-only. Tanpa island React.
- `src/styles/lesson.css` (tambahan baru, token tidak diubah).
- Lesson f1-03 Two Pointers lengkap (8 bagian), snippet `pair_sum_sorted`, `remove_in_place`, `three_sum`, `dutch_flag`
  (py + ts + test, test acak vs brute force untuk pair_sum dan three_sum, dutch_flag diuji semua kombinasi sampai n = 7).

## Keputusan

- Sederhana (§6.11): header tanpa hitungan latihan; pola kedua (searah, tiga zona), kode 3Sum, dilipat dengan `<details>`.
- Semua soal `verified: false`: network ke leetcode.com diblokir proxy sandbox (HTTP 000). Slug ditulis dari pengetahuan
  sendiri (167, 125, 15, 11, 75, 42), tidak ada soal premium.
- `ComplexityTable` memakai props `kasus/waktu/memori/kenapa` (bukan `op/time/space/why` seperti di LESSON_TEMPLATE lama).
  `Signals` memakai slot, bukan `items`. Template perlu disesuaikan (tugas bagian lain Sesi 04).
- Memori 3Sum dicatat O(n) di template (salinan `sorted`); O(1) tambahan bila sort in-place.
- Tabel markdown di lesson: kolom terakhir diberi `min-width` (global di PageTitle) supaya tidak menyempit di mobile.

## Verifikasi

Playwright 375 dan 1280, terang dan gelap: scroll horizontal halaman 0, tanpa error console. Centang soal dan "Tandai
selesai" bertahan setelah reload, strip fase ikut terisi, "Batalkan" bekerja; target sentuh checkbox 44x44.
Critique mandiri (design-critique): lencana "belum dicek" berulang terlalu berisik (diperbaiki jadi satu catatan);
kolom tabel jejak 3Sum menyempit di mobile (diperbaiki).

## Belum / sisa

- Integrasi `TwoPointersViz`: ganti komentar `{/* TODO(integrasi): ... */}` di bagian 2 dengan
  `import TwoPointersViz from '../../../components/viz/TwoPointersViz.tsx'` dan `<TwoPointersViz client:visible />`.
- Navigasi "Sebelumnya/Berikutnya" bawaan Starlight; tidak diubah.
- Strip fase di mobile berisi kotak 24px (tautan); navigasi utama tetap lewat sidebar/menu.
- Verifikasi URL soal oleh sesi QA (16/19).
- Sidebar: penanda hanya untuk lesson yang ada di koleksi; "berikutnya" = lesson terdaftar pertama yang belum selesai.
