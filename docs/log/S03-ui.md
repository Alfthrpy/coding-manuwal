# Sesi 03 (bagian UI) — 2026-12-03

Branch `s03-ui`. Bagian lain Sesi 03 (schema, `lib/progress`, `ProblemList`, `LessonDone`, toolkit,
`new:lesson`) dikerjakan paralel di branch lain.

## Dikerjakan

- `src/styles/tokens.css`: token DESIGN §6.1–§6.3 (gelap bawaan/fallback, terang via `data-theme`), font Geist +
  Geist Mono self-host (`@fontsource/geist-sans`, `@fontsource/geist-mono`; 400–700 / 400–600).
- `src/styles/starlight.css`: pemetaan `--sl-*` ke token, empat ukuran teks, judul, header, sidebar, tabel,
  kode inline, Aside, Tabs, tombol, fokus, reduced-motion. Tanpa warna/ukuran literal.
- Tema Expressive Code: `src/styles/ec-theme.mjs` (dua tema + styleOverrides dari token CSS). Warna sintaks harus
  literal, jadi dicerminkan dari token; `src/styles/tokens.test.ts` menjaga keduanya sama.
- Override: `SiteTitle` (logo 6 kotak). Beranda sederhana (`index.mdx` + `PhaseBoard.astro` + `phases.ts`): H1,
  satu kalimat, satu tombol "Mulai F0·01", papan fase statis (kotak F0·01 bercincin oranye), tanpa blok lain (§6.11).
- Komponen konten: `Snippet` (hapus `export` di awal baris), `CodeTabs` (`syncKey="lang"`), `ComplexityTable`,
  `Signals` (slot bawaan = daftar `+`; slot `no` = daftar `−`), `Pitfalls` (slot `<ol>` bernomor `01`).
- Demo: `/dev/komponen/` (`src/pages/dev/komponen.astro`, tidak di sidebar).
- Verifikasi: Playwright 375 dan 1280, terang dan gelap, Beranda dan demo; scroll horizontal halaman 0 di semua.
  Tabel/kode scroll di dalam wrapper. Gate: check, test, lint, build lulus.

## Keputusan

- Papan Beranda statis (belum ada `progress.ts` di branch ini); kotak bukan link, hanya label baris yang link ke
  halaman fase. Tombol "Mulai F0·01" mengarah ke `/fase-0-fondasi/` sampai lesson f0-01 ada.
- `Signals`/`Pitfalls` memakai slot (bukan array props) supaya markdown inline (`code`) bisa dipakai di MDX.
- Aside tip memakai hijau `--h4` yang dilarutkan (`color-mix`) dan danger memakai `--bad-tint` turunan; keduanya
  tidak ada di tabel §6.1.
- Tema bawaan: skrip Starlight sudah mengikuti sistem dengan fallback gelap; tidak diubah.

## Temuan critique (diri sendiri) dan perbaikan

- Kotak papan kosong nyaris tak terlihat di mode gelap: ditambah garis dalam 1px `--line`.
- Jarak baris papan terlalu longgar: dirapatkan. Kolom hitungan mobile dilebarkan (`0/10` menempel).
- Tabel kompleksitas tidak selebar kolom: `display: table`. Latar Aside tip terlalu pekat: dilarutkan.
- Select tema terpotong ("Tera..."): `min-width`.

## Belum / sisa

- `PageTitle` (header "stasiun" lesson + strip fase), `Sidebar` dengan titik progres, papan berprogres, "Ulas lagi",
  kunjungan pertama: menunggu `progress.ts` dan frontmatter `lesson`.
- Beranda splash di mobile tidak punya pemilih tema (Starlight menaruhnya di drawer sidebar, splash tanpa sidebar).
- Tombol Salin EC memakai label bawaan, belum disamakan dengan "Salin"/"Tersalin" §6.5.
- Belum ada pemeriksaan `design:accessibility-review` penuh.

## Permintaan untuk bagian lain

- Lesson: pakai `<CodeTabs src="f1/two_pointers/pair_sum_sorted" />` (tanpa ekstensi). Dua bahasa wajib ada.
- Sesi 15: hubungkan `PhaseBoard` ke `lib/progress` dan ganti tautan Mulai ke lesson f0-01.
