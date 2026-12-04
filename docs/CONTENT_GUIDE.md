# CONTENT GUIDE — Gaya & Aturan Materi

## Suara & gaya

- Bahasa Indonesia santai tapi presisi, sapa pembaca dengan "kamu". Hindari bahasa terlalu formal.
- Istilah teknis tetap bahasa Inggris dan *konsisten* (array, stack, queue, two pointers, sliding window,
  memoization). Saat pertama muncul boleh diberi padanan: "*hash map* (tabel pasangan kunci-nilai)".
- Kalimat pendek. Satu paragraf = satu ide. Pakai bullet & tabel bila membantu.
- Selalu jelaskan **kenapa**, bukan hanya **bagaimana**. Setiap template punya invariant/alasan kebenaran.
- Contoh angka konkret lebih baik dari penjelasan abstrak. Telusuri contoh kecil dengan tabel langkah.
- Panjang lesson wajar: 1.200–3.000 kata. Lesson lanjut boleh lebih panjang, tapi pecah dengan heading.

## Kode

- Identifier bahasa Inggris (`left`, `right`, `window_count`), komentar boleh bahasa Indonesia singkat.
- Python: idiomatik, type hints di signature, standard library saja, tidak ada variabel global yang
  tidak perlu. Gaya mengikuti ruff.
- TypeScript: strict, tanpa `any`, fungsi murni bila mungkin, ES2022, tanpa dependency.
- Nama fungsi & parameter **sama** antara Python dan TS (beda konvensi casing boleh: `pair_sum_sorted`
  ↔ `pairSumSorted`).
- Snippet LeetCode-style: fungsi bebas (bukan class `Solution`), kecuali soal desain (LRU Cache, Trie).
  Sebutkan di teks cara membungkusnya ke class `Solution` bila perlu.
- Snippet HackerRank-style (I/O): baca semua input sekaligus, output digabung sekali.

## Test snippet

- Contoh dari soal + edge case: kosong, 1 elemen, semua sama, sudah terurut / terbalik, negatif, nilai
  besar (TS: > 2^31, perhatikan > 2^53).
- Untuk struktur data & algoritma non-trivial: **test acak vs brute force** (seed tetap, ≥ 200 iterasi
  kecil).
- Test Python dan TS untuk snippet yang sama sebaiknya memakai kasus yang sama.

## Akurasi (wajib)

- Klaim kompleksitas dicek ulang; sebutkan apakah rata-rata, amortized, atau worst-case.
- **Jangan mengarang soal.** Cantumkan hanya soal yang kamu yakin ada dengan judul & URL persis.
  - LeetCode: `https://leetcode.com/problems/<slug>/`
  - HackerRank: `https://www.hackerrank.com/challenges/<slug>/problem`
  - Kalau slug tidak bisa diverifikasi (network diblokir), set `verified: false`. Sesi QA akan memeriksa.
- Tidak memakai soal LeetCode premium.
- Jangan menyalin teks soal atau editorial; cukup judul + link + catatan petunjuk singkat buatan sendiri.
- Jangan menulis solusi lengkap untuk soal latihan (boleh untuk "Contoh dibedah").

## Visualizer

- Maksimal ~20 elemen agar terbaca di mobile. Sediakan preset input + input kustom tervalidasi.
- Setiap frame punya `message` bahasa Indonesia yang menjelaskan *kenapa* langkah itu terjadi.
- Penanda tidak hanya warna (pakai label L/R, ikon, atau teks).

## First principles dan visualisasi wajib

- Setiap lesson punya subbagian `### Dari first principles` di akhir Intuisi: mulai dari mesin atau batasan dasar
  (anggaran operasi, memori kontigu, float 64-bit, batas bawah informasi), turunkan kenapa teknik itu perlu ada,
  sebutkan syaratnya (monotonisitas, invers, tatanan total) dan kapan ia gagal.
- Setiap konsep utama di lesson punya visualisasi interaktif (bukan hanya tabel markdown). Satu komponen boleh
  punya beberapa mode (`ModeSwitch`) bila lesson memuat beberapa konsep. Kerangka: `Player` + view
  (`ArrayView`, `BarsView`, `StackView`, `GridView`, `TableView`, `TreeView`, `GraphView`, `ListView`) +
  `PresetForm` untuk input kustom. Logika di `src/viz/algos/*.ts` (fungsi murni, wajib di-test).
- Tampilkan biaya nyata bila relevan (jumlah perbandingan, elemen berpindah, percobaan), bukan hanya klaim Big-O.
