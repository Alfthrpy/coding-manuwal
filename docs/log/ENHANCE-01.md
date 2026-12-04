# ENHANCE-01 — Penjelasan first principles + visualisasi nyata untuk Fase 0–3 — 2026-12-04

Branch `enhance/first-principles-viz` (dari `main`). Permintaan pemilik: perkaya lesson yang sudah ada dengan
penjelasan teknis berbasis first principles, dan setiap konsep wajib punya visualisasi yang sungguhan.

## Dikerjakan

### 1. Penjelasan first principles (22 lesson)

Tiap lesson Fase 0–3 mendapat subbagian `### Dari first principles` di akhir **1. Intuisi**. Polanya: mulai dari
mesin atau batasan dasar (anggaran operasi, memori kontigu, float 64-bit, batas bawah informasi), turunkan kenapa
teknik itu harus ada, sebutkan syarat (monotonisitas, invers, tatanan total) dan kapan ia gagal.

### 2. Visualisasi: dari 7 menjadi 21 lesson ber-viz interaktif

Sebelumnya 15 dari 22 lesson hanya punya tabel markdown di bagian "Visualisasi". Sekarang semuanya memakai `Player`
(mundur/putar/maju, "Tebak dulu", variabel, kode tersorot, input kustom tervalidasi).

| Lesson | Komponen | Konsep yang divisualkan |
|---|---|---|
| f0-02 | `ShiftCostViz` | biaya `list.pop(0)` vs `pop()` vs `deque.popleft()` (elemen yang berpindah dihitung) |
| f0-03 | `LexSortViz` | `sort()` bawaan JS mengurutkan sebagai teks (batang tidak naik) vs `a - b` |
| f0-04 | `TokenReaderViz` | aliran token + penunjuk `pos`; token kurang/berlebih |
| f0-06 | `EuclidViz` | gcd sebagai tabel yang bertambah; lcm |
| f1-01 | `ArrayMatrixViz` | rotasi array (3 reverse), rotasi matrix (transpose + balik baris), spiral (4 batas) |
| f1-02 | `HashingViz` | hash table dari nol (bucket, tabrakan, pencarian) + Two Sum dengan map |
| f1-05 | `PrefixSumViz` | prefix 1D, 2D (inklusi–eksklusi), Subarray Sum = K |
| f1-06 | `StackViz` | validasi kurung, postfix (RPN), min-stack |
| f1-08 | `DequeWindowViz`, `StackViz` (twostacks) | sliding window max dengan deque; queue dari dua stack |
| f1-09 | `LinkedListViz` | balik list (prev/cur/nxt), Floyd (deteksi + awal siklus) |
| f2-01 | `SortingViz` | insertion/merge/quick sebagai batang + penghitung perbandingan nyata |
| f2-02 | `ComparatorViz` | Largest Number (a+b vs b+a), coordinate compression |
| f2-04 | `AnswerSpaceViz` | binary search pada ruang jawaban + pembagian serakah (Split Array Largest Sum) |
| f3-01 | `DivideConquerViz` | pohon rekursi Maximum Subarray, pangkat cepat |
| f3-03 | `NQueensViz` | pasang/cek/mundur dengan penghitung percobaan vs n^n |

Lesson yang sudah punya viz (f0-01, f0-05, f1-03, f1-04, f1-07, f2-03, f3-02) tidak diubah selain bagian first
principles untuk yang belum punya.

### 3. Infrastruktur bersama baru (tidak mengubah komponen lama)

- `BarsView.tsx`: batang vertikal + buffer (`BarsData`). `ListView.tsx`: linked list SVG berpanah (`ListData`).
- `PresetForm.tsx` (`PresetForm`, `ModeSwitch`): form input tervalidasi + tombol contoh, dan pemilih mode.
- `src/viz/parse.ts`: parser "daftar ; angka". `src/components/viz/xviz.css`: gaya tambahan, hanya token.
- Tipe baru di `src/viz/types.ts`: `BarsData`, `ListData`.
- Semua logika algoritma = fungsi murni di `src/viz/algos/*.ts` dengan test (acak vs brute force bila relevan).

## Verifikasi

- `npm run check` 0 error; `npm run lint` bersih; `npm test`: 491 test TS + 245 test Python lulus; `npm run build` sukses (42 halaman).
- Playwright: tiap halaman dijalankan sampai langkah terakhir untuk semua mode, input salah menampilkan pesan galat,
  tanpa error konsol. Screenshot dicek di 380px dan 900px, tema terang dan gelap (tidak di-commit).

## Keputusan

- Beberapa viz memakai beberapa mode pada satu komponen (satu lesson = satu komponen) supaya tiap konsep di lesson itu
  punya visual tanpa memperpanjang halaman. Karena state per mode berbeda, `frames`/`render` di komponen multi-mode
  di-cast; tipe asli tetap dijaga di fungsi `*Frames` dan di test.
- Tabel penelusuran lama tetap dipertahankan di bawah viz sebagai "versi tabel untuk ditelusuri dengan tangan".
- Pembanding hash di `HashingViz` sengaja sederhana (jumlah kode karakter mod 5) supaya tabrakan mudah dipaksa;
  teks menyebut bahwa hash nyata berbeda tetapi prinsipnya sama.

## Belum beres / catatan

- Konsep yang masih tanpa viz sendiri: Kalkulator dengan kurung (f1-06), counting sort (f2-01), Closest pair (f3-01),
  Word Search II + trie (f3-03, menunggu `Trie` di Sesi 08), Floyd untuk "dua list terurut digabung" (dummy node, f1-09).
- Belum ada pengujian komponen React otomatis (hanya fungsi frame + smoke Playwright manual).
- Semua URL soal tetap `verified: false` seperti di log S07.
- Sesi 08 dan seterusnya sebaiknya memakai `PresetForm`, `ModeSwitch`, `BarsView`, `ListView` bila cocok.
