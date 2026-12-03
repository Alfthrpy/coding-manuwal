# DESIGN — Brief, Proses & Aturan Anti-"AI Slop"

> Tujuan: DSA Dojo harus terlihat seperti produk yang dirancang studio independen yang baik, bukan template
> dokumentasi bawaan atau halaman buatan AI yang generik. Desain disusun dulu sebagai **artifact** (Sesi 02),
> disetujui pemilik, baru diimplementasikan (Sesi 03).

## 1. Proses (Sesi 02)

1. Panggil tool artifact `guide` dengan `intent: "design"` (pakai tipe Design bila tersedia) dan baca topik
   `design`.
2. Muat skill desain dan pakai sesuai perannya:
   - `design:design-system` → menyusun token (warna, tipe, spasi, radius, garis) & spesifikasi komponen.
   - `design:ux-copy` → semua microcopy bahasa Indonesia (tombol, empty state, pesan error, label viz).
   - `design:design-critique` → kritik mandiri setiap arah sebelum ditunjukkan ke pemilik.
   - `design:accessibility-review` → audit WCAG 2.1 AA (kontras, fokus, target sentuh 44px, keyboard).
3. Buat **2–3 arah visual** (lihat §4) pada satu layar kunci: Beranda dengan peta jalur. Pemilik memilih.
4. Kembangkan arah terpilih ke **semua layar wajib** (§3), desktop + mobile, terang + gelap.
5. Hasil akhir dicatat di §6 dokumen ini: link artifact, token final, aturan komponen. Sesi 03 hanya
   mengimplementasikan apa yang tertulis di §6.

**Gate:** Sesi 03 tidak boleh mulai sebelum pemilik menyetujui desain (catat tanggal & versi artifact).

## 2. Brief

- **Pembaca:** orang Indonesia yang belajar DSA untuk HackerRank/LeetCode; membaca lama, sering di laptop
  sambil membuka judge di tab lain, kadang di HP.
- **Voice:** *everyday/learning*: tenang, fokus, serius tapi tidak kaku. Ide terlihat lewat bidang warna,
  tipografi, dan satu gambar khas; bagian kerja (teks, kode, viz) tetap sangat jelas.
- **Ide (dari dunia subjek):** **peta jalur kereta / transit map**. Kurikulum adalah jaringan jalur:
  setiap fase satu jalur berwarna, setiap lesson satu stasiun, prasyarat adalah persimpangan. Progress
  mengisi stasiun. Ide ini dipakai dari beranda sampai halaman lesson (penanda "stasiun" di header lesson,
  jalur kecil di sidebar, nomor lesson sebagai kode stasiun `F1·03`).
- **Gambar utama:** di Beranda dan Roadmap, peta jalur yang hidup (status progress nyata dari localStorage),
  35–55% layar pertama. Di halaman lesson, visualizer adalah gambar utamanya.
- **Visualizer = instrumen:** semua viz memakai satu bahasa visual (garis, label pointer, warna status yang
  sama), terasa seperti satu alat ukur, bukan kumpulan demo terpisah.

## 3. Layar wajib di artifact

1. Beranda: peta jalur + tombol "Mulai"/"Lanjutkan" + ringkasan progress.
2. Halaman lesson (contoh f1-03 Two Pointers): header stasiun, 8 bagian anatomi, tab kode Python/TS,
   kotak Sinyal, Jebakan, tabel kompleksitas, daftar latihan dengan checkbox.
3. Visualizer (player + view array & graph) dalam keadaan sedang berjalan.
4. Roadmap (peta penuh + progress per fase + export/import).
5. Cheatsheet (tabel padat) dan Pattern Finder (search + hasil).
6. Mobile 375–400px untuk layar 1–3; dark mode untuk layar 1–2.

## 4. Kandidat arah visual (dieksplorasi di Sesi 02, boleh diganti bila ada yang lebih baik)

| Arah | Tipe | Warna | Layout |
|---|---|---|---|
| **A. Jadwal kereta Swiss** | Archivo (lebar 112, wt 800) + Archivo | putih #fff, hitam, merah sinyal #e4002b, satu abu; malam #0e0e0e; warna jalur fase hanya di peta & penanda kecil | tepi kiri tegas, kode stasiun besar menggantung di kolom kiri, garis atas tebal |
| **B. Kantor perencanaan** | Schibsted Grotesk 700 + Schibsted Grotesk | batu #e7e4df, hitam, bata #c8371e, panel putih; malam #171513 | dipimpin tabel yang digaris rapi (daftar lesson & latihan sebagai gambar utama) |
| **C. Ruang kendali** | Inter Tight 600 + Inter | panel baja #d5dbe0, hitam, putih, merah alarm #e8251a; malam #16191c | satu readout dominan (progress) 40% lebar, strip tipis bertumpuk di sampingnya |

Font kode: satu monospace yang jelas (mis. JetBrains Mono atau IBM Plex Mono), **hanya** untuk kode.
Semua font di-self-host (`@fontsource/*`), maksimal 2 keluarga + 1 mono.

## 5. Aturan anti-"AI slop" (wajib, dicek di setiap PR yang menyentuh UI)

**Hindari:**
- Hero generik "judul + subjudul + 3 kartu fitur ber-ikon" dan grid kartu ber-border yang seragam.
- Eyebrow huruf kapital ber-tracking / monospace di atas judul, garis kecil di atas headline.
- Satu kata di headline diberi warna atau miring.
- Gradien ungu/biru, neon di atas hitam/navy, cream + serif + aksen karat/hijau tua.
- Bayangan besar yang lembut, aksen bar di sisi kartu, glassmorphism, blur dekoratif.
- Ikon emoji di UI, ilustrasi stok, blob dekoratif yang tidak membawa informasi.
- Semua elemen di tengah; teks abu kecil di atas latar pucat dengan biru/teal yang ragu-ragu.
- Font Bricolage Grotesque; lebih dari 2 keluarga font.
- Slogan kosong ("Kuasai algoritma dengan mudah!"), em-dash dekoratif, copy yang mengulang judul.

**Lakukan:**
- Warna dipakai dengan yakin dalam bidang datar yang luas; satu warna dominan, satu pendukung, satu aksen
  tajam untuk yang penting. Neutral condong ke warna dominan.
- Empat ukuran teks saja. Judul 32–52px (line-height 1.05, tracking −0.02em). Body 16–17px, ≤ 70 karakter
  per baris, tidak ada teks < 13px. Label pakai sentence case.
- Hirarki lewat ukuran & berat, spasi, dan perataan, bukan lewat kotak dan bayangan.
- Teks & tabel berbagi satu tepi kiri dan satu sistem lebar. Tabel digaris tipis dan rapi.
- Satu gerakan bermakna (mis. stasiun terisi saat lesson selesai, viz melangkah), mati saat
  `prefers-reduced-motion`.
- Copy spesifik dan konkret. Contoh: "Lanjutkan: F1·04 Sliding Window", bukan "Mulai perjalananmu".
- Kontras WCAG AA di terang & gelap; target sentuh 44px; fokus terlihat; status tidak hanya dengan warna.
- Tidak ada scroll horizontal di 360px; tabel & kode di wrapper `overflow-x:auto`.
- Mode gelap = ide yang sama di malam hari, bukan inversi otomatis.

## 6. Hasil final (diisi Sesi 02)

- Link artifact desain: _(belum final)_. Eksplorasi 3 arah Beranda (Sesi 02, 2026-12-03, versi
  `1796293889-464e`): https://claude.ai/artifact/JqHWqJw4W4YSc9rJGQ411h (private milik pemilik), **ditolak**.
  Putaran 2, arah terminal/IDE (2026-12-03, versi `1796295232-5876`):
  https://claude.ai/artifact/N7vRsz8eDLdWU6eCLkrxej
- Arah terpilih & tanggal persetujuan: _(belum)_
- Token: warna (terang/gelap), tipe (keluarga, 4 ukuran, berat), spasi, radius, garis, warna 10 jalur fase:
  _(belum)_
- Spesifikasi komponen (header lesson, CodeTabs, Signals, Pitfalls, ComplexityTable, ProblemList, Player,
  view viz, peta jalur, kartu toolkit): _(belum)_
- Tema highlight kode (Expressive Code) yang cocok dengan token: _(belum)_
