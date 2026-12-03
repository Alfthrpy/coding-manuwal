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
3. Buat **2–3 arah visual** (lihat §4) pada satu layar kunci: Beranda + ringkasan progres. Pemilik memilih.
4. Kembangkan arah terpilih ke **semua layar wajib** (§3), desktop + mobile, terang + gelap.
5. Hasil akhir dicatat di §6 dokumen ini: link artifact, token final, aturan komponen. Sesi 03 hanya
   mengimplementasikan apa yang tertulis di §6.

**Gate:** Sesi 03 tidak boleh mulai sebelum pemilik menyetujui desain (catat tanggal & versi artifact).

## 2. Brief

- **Pembaca:** orang Indonesia yang belajar DSA untuk HackerRank/LeetCode; membaca lama, sering di laptop
  sambil membuka judge di tab lain, kadang di HP.
- **Voice:** *everyday/learning*: tenang, hangat, fokus, serius tapi tidak kaku. Gelap ala editor kode adalah
  tema bawaan; terang setara, bukan inversi.
- **Ide (dari dunia subjek, dipilih pemilik di Sesi 02 putaran 2): papan latihan (heatmap).** Kurikulum
  adalah papan: satu baris satu fase, satu kotak satu lesson. Kotak makin pekat setiap latihan lesson itu
  dicentang, ✓ saat lesson selesai, kotak bergaris oranye untuk lesson berikutnya. Ide yang sama dipakai dari
  Beranda (papan penuh), Roadmap (papan bernomor dengan angka latihan), sidebar (titik kecil per fase), sampai
  header lesson (strip posisi di fase). Kode lesson ditulis `F1·03`.
- **Gambar utama:** di Beranda dan Roadmap, papan latihan dengan progres nyata dari localStorage. Di halaman
  lesson, visualizer adalah gambar utamanya.
- **Visualisasi menambah pemahaman (permintaan pemilik):** setiap penjelasan algoritma disertai visualisasi
  yang menarik dan benar-benar membantu: memperlihatkan *kenapa* langkah itu benar (invariant, kandidat yang
  dibuang, sumber nilai DP), bukan hanya animasi. Semua viz memakai satu bahasa visual (status, pointer,
  sorotan kode; §6.6), terasa seperti satu alat, bukan kumpulan demo terpisah.
- **Tanpa tekanan "streak":** tidak ada hitungan hari beruntun, kalender aktivitas, atau pesan yang
  menyalahkan. Pengulangan diarahkan lewat "Ulas lagi" (spaced repetition ringan).

## 3. Layar wajib di artifact

1. Beranda: papan latihan + tombol "Lanjutkan"/"Mulai" + ringkasan progres (+ keadaan kunjungan pertama).
2. Halaman lesson (contoh f1-03 Two Pointers): header lesson, 8 bagian anatomi, tab kode Python/TS,
   kotak Sinyal, Jebakan, tabel kompleksitas, daftar latihan dengan checkbox.
3. Visualizer (Player + view array, graph, tabel DP, grafik) dalam keadaan sedang berjalan.
4. Roadmap (papan penuh + progres per fase + ekspor/impor).
5. Cheatsheet (tabel padat) dan Pattern Finder (search + hasil + hasil kosong).
6. Mobile 390px dan desktop 1280px, terang dan gelap, untuk semua layar di atas.

## 4. Arah visual yang dieksplorasi

- **Putaran 1 (ditolak):** A jadwal kereta Swiss, B kantor perencanaan, C ruang kendali. Semua memakai
  metafora peta jalur/transit map. Pemilik: terlalu serius/kaku, metafora transit tidak disukai.
  Artifact: https://claude.ai/artifact/JqHWqJw4W4YSc9rJGQ411h
- **Putaran 2 (gelap ala terminal/IDE):** A ruang kerja (editor + explorer), B sesi terminal, **C papan
  latihan (heatmap) → dipilih pemilik.** Artifact: https://claude.ai/artifact/N7vRsz8eDLdWU6eCLkrxej
- **Final (arah C dikembangkan):** lihat §6.

Font: Geist (UI) + Geist Mono (kode, angka, kode lesson, sel viz). Hanya 1 keluarga + 1 mono, self-host.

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
- Satu gerakan bermakna (mis. kotak lesson terisi saat latihan dicentang, viz melangkah), mati saat
  `prefers-reduced-motion`.
- Copy spesifik dan konkret. Contoh: "Lanjutkan: F1·04 Sliding Window", bukan "Mulai perjalananmu".
- Kontras WCAG AA di terang & gelap; target sentuh 44px; fokus terlihat; status tidak hanya dengan warna.
- Tidak ada scroll horizontal di 360px; tabel & kode di wrapper `overflow-x:auto`.
- Mode gelap = ide yang sama di malam hari, bukan inversi otomatis.

## 6. Hasil final (diisi Sesi 02)

### 6.0 Status, link, asumsi

- **Artifact desain final:** https://claude.ai/artifact/BA4oEZDJE4zsKb8NjE3qkE (canvas, private milik
  pemilik), versi `1796298821-f07c`, dibuat 2026-12-03. 51 artboard: sistem (2), halaman
  desktop 1280 (11), halaman mobile 390 (11), visualizer desktop 880 dan mobile 390 (24), dan 3 komponen
  sumber (`Situs`, `Viz`, `Sistem`). Token di canvas ada di `project/dojo.css`; nilainya sama persis dengan
  tabel di bawah.
- **Arah terpilih:** C "Papan latihan" (pemilik, 2026-12-03, putaran 2).
- **Persetujuan desain final:** disetujui sebagai **rancangan acuan, dengan catatan revisi** (pemilik, 2026-12-03,
  artifact versi `1796298821-f07c`). Catatan revisi di §6.11 **wajib** diterapkan saat implementasi; desain
  di canvas tidak digambar ulang.
- **Asumsi yang perlu dikonfirmasi pemilik** (diputuskan agent karena belum dijawab):
  1. Kalender aktivitas 12 minggu dari putaran 2 **dibuang**. Penggantinya blok "Ulas lagi" (3 lesson yang
     selesai > 7 hari lalu, dihitung dari tanggal di `dsa-dojo:v1`). Tidak ada streak, tidak ada "hari aktif".
  2. Angka di Beranda: lesson selesai, latihan dicentang, lesson selesai di fase aktif. Tidak ada persentase.
  3. Mode "Tebak dulu" di visualizer **mati secara bawaan**, bisa dinyalakan per viz (tidak disimpan).
  4. Patokan kecepatan di grafik Big-O: ±10⁷ operasi sederhana/detik untuk Python, ±10⁸ untuk TypeScript
     (Node). Ditulis sebagai patokan kasar di UI.
  5. Tema bawaan mengikuti sistem (`prefers-color-scheme`); kalau sistem tidak menyatakan, gelap.
  6. Di mobile, kotak papan Beranda (24px) bukan link (terlalu kecil untuk disentuh); navigasi lewat
     "Lanjutkan", Menu, dan Roadmap (tile 44px).

### 6.1 Token warna

Semua warna sebagai CSS custom property di `src/styles/tokens.css`, di-scope ke `:root[data-theme='dark']` dan
`:root[data-theme='light']` (atribut Starlight). Tidak ada hex di luar file token.

| Token | Gelap | Terang | Dipakai untuk |
|---|---|---|---|
| `--bg` | `#121412` | `#ffffff` | latar halaman |
| `--bg-2` | `#181b18` | `#f5f7f4` | sidebar, blok kode, input, panel viz |
| `--bg-3` | `#1f231f` | `#eceeea` | item aktif sidebar, tab terpilih, `code` inline, sel DP terisi |
| `--line` | `#272b27` | `#dfe4dd` | garis pemisah dekoratif, garis tabel |
| `--line-strong` | `#646c61` | `#858c82` | batas kontrol (input, tombol sekunder, checkbox, chip), header tabel; ≥ 3:1 |
| `--ink` | `#e9ece6` | `#141713` | teks utama; juga `--focus` |
| `--dim` | `#9ea59a` | `#5d655a` | teks sekunder, meta, label |
| `--acc` | `#ff8f4a` | `#ad4609` | oranye: "berikutnya", tombol utama, status **aktif** viz, kode lesson, Hard |
| `--on-acc` | `#1a0c03` | `#ffffff` | teks di atas `--acc` |
| `--acc-tint` | `#3a2312` | `#fdebdd` | isi sel aktif, baris kode tersorot, baris tabel terpilih |
| `--cmp` | `#6cb6ff` | `#0b5cad` | biru: status **dibandingkan** viz, garis anggaran waktu Big-O |
| `--cmp-tint` | `#15263a` | `#e3effc` | isi sel dibandingkan |
| `--bad` | `#ff8577` | `#b42318` | pesan error, "Belum tepat.", "terlalu lambat", sinyal "bukan" |
| `--h0` | `#1f231f` | `#eceeea` | papan: lesson belum ada latihan dicentang |
| `--h1` | `#264a2b` | `#c3e2b5` | papan: ≤ 25% latihan; viz: **kandidat** |
| `--h2` | `#33703a` | `#87c37a` | papan: ≤ 50% |
| `--h3` | `#4f9e4f` | `#4a9a43` | papan: ≤ 75%; garis rentang viz |
| `--h4` | `#86c96f` | `#23672a` | papan: semua; viz: **selesai**; centang; teks "aman" |
| `--on-h1`…`--on-h4` | `#e9ece6`, `#e9ece6`, `#0b160b`, `#0b160b` | `#141713`, `#141713`, `#141713`, `#ffffff` | teks/glyph di atas kotak hijau |
| `--kw` `--fn` `--str` `--num` `--cm` | `#ff9e6b` `#d8c46a` `#8cc8ff` `#86c96f` `#8b9387` | `#ad4609` `#6d5a00` `#0b5cad` `#23672a` `#5d655a` | sintaks kode (6.8) |

Level papan: `h = 0` bila 0 latihan dicentang, selain itu `ceil(4 · dicentang / total)` (1–4). Lesson tanpa
latihan: `h4` bila selesai, `h0` bila belum. Lesson berikutnya: tanpa isi, `box-shadow: inset 0 0 0 3px
var(--acc)` (2px di mobile) + glyph `→`.

Kontras terukur (WCAG 2.1): ink/bg 15.5 dan 18.1; dim/bg 7.3 dan 6.0; dim/bg-3 6.3 dan 5.2; acc/bg 8.2 dan
5.7; acc/bg-2 7.7 dan 5.3; on-acc/acc 8.5 dan 5.7; cmp/bg 8.6 dan 5.9; bad/bg 7.8 dan 6.6; teks di h1/h2/h3/h4
8.4/5.0/5.6/9.4 dan 12.8/8.7/5.2/6.9; line-strong/bg 3.4 dan 3.5; semua warna sintaks di `--bg-2` dan
`--acc-tint` ≥ 4.6.

### 6.2 Tipe

- Keluarga: **Geist** (UI) dan **Geist Mono** (kode, angka besar, kode lesson `F1·03`, hitungan `3/9`, sel
  viz, label pointer). Self-host `@fontsource/geist-sans` dan `@fontsource/geist-mono`, berat 400/500/600/700.
- Empat ukuran, tidak ada teks < 14px (glyph ikon kecil seperti ✓ di pojok sel boleh 11–12px):

| Token | Ukuran | Line-height | Berat | Pemakaian |
|---|---|---|---|---|
| `--fs-1` | 44px (mobile ≤ 600px: 34px) | 1.05, tracking −0.02em | 600 | H1 halaman |
| `--fs-2` | 24px | 1.2, tracking −0.01em | 600 | H2 bagian, angka besar (mono), judul "Berikutnya" |
| `--fs-3` | 16px | 1.6 | 400 (tombol 600) | isi, tombol, pesan viz |
| `--fs-4` | 14px | 1.6 | 400/500/600 | meta, label, legenda, kode, tabel, sel viz |

- Prosa maks. 68ch. Label sentence case. Tidak ada eyebrow kapital; kode lesson oranye mono kecil di atas H1
  adalah identitas lesson, bukan eyebrow dekoratif.

### 6.3 Spasi, radius, garis, gerak

- Spasi (kelipatan 4): `--s-1` 4, `--s-2` 8, `--s-3` 12, `--s-4` 16, `--s-5` 24, `--s-6` 32, `--s-7` 48,
  `--s-8` 64. Padding konten desktop 32/48, mobile 24/16. Antar bagian lesson: 32 + garis `--line`.
- Radius: `--r-1` 4 (code inline, sel kecil), `--r-2` 6 (sel papan, tab), `--r-3` 8 (tombol, input, chip),
  `--r-4` 10 (blok kode, panel viz). Lingkaran hanya untuk simpul graph.
- Garis: 1px `--line` untuk pemisah; 1px `--line-strong` untuk batas kontrol; 2px `--focus` untuk fokus
  (`outline-offset: 2px`). Tanpa bayangan; satu-satunya `box-shadow` = cincin "berikutnya".
- Gerak: `--dur-1` 120ms (hover), `--dur-2` 240ms (transisi warna sel viz), easing
  `cubic-bezier(.2,.7,.2,1)`. Hanya `background-color`/`border-color` yang ditransisikan; posisi tidak
  dianimasikan. Di `prefers-reduced-motion: reduce` semua transisi 0 dan viz tidak pernah autoplay.

### 6.4 Tata letak & Starlight

- Desktop ≥ 1024: header 56px (logo, tombol Cari `Ctrl K` = Pagefind, tombol tema), sidebar 256px `--bg-2`,
  konten. Lesson: kolom isi ≤ 720px + TOC kanan 200px, jarak 48. Beranda: papan (`minmax(0,1fr)`) + kolom
  kanan 280px.
- Mobile < 768: header berisi tombol "Cari" dan "Menu" (44px); sidebar jadi drawer Menu; TOC jadi tombol
  "Di halaman ini" di bawah strip lesson. Tidak ada scroll horizontal halaman di 360px; tabel dan kode
  dibungkus `overflow-x:auto` (tabel `min-width: 540px` di mobile).
- Logo: 6 kotak 7px (2 baris × 3) bergaya papan, `--h4` dan `--h1`, + "DSA Dojo" Geist 600 16px.
- Sidebar (override `Sidebar`): per fase satu link "F1 Struktur linear" + hitungan mono `3/9` + baris titik
  10px per lesson (warna level papan). Fase aktif terbuka: daftar lesson `01 Array, string & matrix ✓`.
  Item aktif `--bg-3` + 600, ditandai `aria-current="page"` (CSS hanya memakai `[aria-current="page"]`).

### 6.5 Komponen halaman

**Papan latihan** (`ProgressBoard.tsx`, island; Beranda dan Roadmap)
- Grid: kolom label (desktop 140px: kode fase mono `--dim` + nama, ellipsis), 10 kolom sel, kolom hitungan
  mono `6/6`. Sel desktop 34px, gap 6; mobile 24px, gap 3, label hanya kode fase.
- Sel = `<a>` ke lesson dengan `aria-label="F1·04 Sliding Window, berikutnya, latihan 0 dari 7"` (juga
  `title`). Glyph: `✓` selesai, `→` berikutnya. Slot kosong = `<span aria-hidden>`. Mobile: sel `<span>`
  (bukan link), `role="listitem"` tetap dengan label yang sama.
- Legenda di bawah: "Latihan dicentang: sedikit ■■■■ semua", "✓ lesson selesai", "→ berikutnya".
- Diperbarui lewat `subscribe()` dari `progress.ts`; kotak berganti level dengan transisi warna `--dur-2`.

**Roadmap tile**: 58×58 (mobile: lebar fleksibel, tinggi 44), nomor `04` di atas, `3/7` di bawah (lesson
tanpa latihan: `–`), level papan sebagai isi. Judul baris = `h2` "F1 Struktur linear" + "3/9 lesson, 13/71
latihan". Tombol "Ekspor progres" / "Impor progres" di header; di bawah papan: status impor (`role=status`) +
penjelasan penyimpanan.

**Berikutnya** (Beranda kanan): label "Berikutnya" `--dim`, judul `fs-2` dengan kode oranye mono, satu kalimat
isi, tombol utama "Lanjutkan F1·04" + sekunder "Lihat roadmap" (mobile: lebar penuh).

**Ulas lagi**: `h2` fs-3, satu kalimat, 3 baris link 52px: kode mono, nama, "12 hari lalu" kanan. Disembunyikan
bila tidak ada lesson selesai > 7 hari. Urut dari yang paling lama.

**Kunjungan pertama** (tanpa progres): panel `--bg-2` bergaris `--line`, `h2` "Belum ada progres di browser
ini", 3 langkah bernomor, tombol "Mulai F0·01" + "Baca cara belajar". Angka jadi `0/59`, F0·01 bercincin oranye.

**Header lesson** (override `PageTitle`): kode `F1·03` oranye mono fs-4 → H1 → meta (`Fase 1, Struktur
linear · Level dasar · ±60 menit · Latihan 3/6`) → strip fase: sel 32px semua lesson di fase itu (lesson ini
diberi outline 2px `--ink`), teks "posisimu di Fase 1".

**Bagian lesson**: `h2` dengan nomor mono `--dim` (1–8), dipisah garis `--line` + 32px.
- Invariant: kotak bergaris `--line-strong` r-3, "**Invariant:** …".
- `Signals`: daftar bergaris, glyph `+` hijau (`--h4`); sub-label "Bukan two pointers kalau:" + glyph `−`
  `--bad`. Glyph `aria-hidden`; arti dibawa oleh teks/label.
- `CodeTabs`: panel `--bg-2` r-4 bergaris `--line`; baris tab `role=tablist` (tab 36px, terpilih `--bg-3`
  600), tombol "Salin" kanan (setelah klik: "Tersalin" 2 detik, `aria-live`). Nomor baris `--cm`.
- `ComplexityTable`: tabel `Kasus | Waktu | Memori | Kenapa`, kompleksitas mono, header `--line-strong`.
- `Pitfalls`: daftar bernomor `01 02` mono oranye.
- Contoh dibedah: daftar `Brute force / Bottleneck / Optimal` (label 120px kiri, mobile bertumpuk) + tombol
  "Lihat kode 3Sum" (disclosure, `aria-expanded`).
- `ProblemList`: baris ≥ 52px: checkbox 22px (`--line-strong`; tercentang `--h4` + ✓), platform `LC`/`HR`
  mono, judul, tingkat mono kanan (Hard oranye), link "Buka" dengan `aria-label="Buka soal 3Sum di LeetCode,
  tab baru"`. Urut Easy → Hard. Ringkasan di atas: "3 dari 6 dicentang."
- `LessonDone`: kotak bergaris, tombol utama "Tandai lesson selesai" (sesudahnya: "Lesson selesai ✓ ·
  Batalkan"), teks "Kotak F1·03 di papan jadi ✓. Bisa dibatalkan kapan saja."
- Navigasi bawah: "Sebelumnya / F1·02 Hashing" dan "Berikutnya / F1·04 Sliding Window".

**Cheatsheet**: H1 + lede, baris link lompat (chip), lalu tabel padat: "Constraint ke kompleksitas" (Batas n,
Kompleksitas yang muat, Teknik khas, Lesson), "Operasi Python vs TS" (operasi + `code` + kompleksitas mono),
"Template" (dibuat otomatis dari snippet/meta). Catatan Python: "Python kira-kira 10 kali lebih lambat dari
TypeScript: kalau mepet, turunkan satu baris."

**Pattern Finder**: `role=search`, input "Ciri soal" 44px + hint contoh; chip fase (`aria-pressed`, terpilih
isi `--ink`); jumlah hasil `role=status`; tiap hasil satu link 2 kolom (mobile 1 kolom): kalimat sinyal dengan
kata yang cocok **tebal + garis bawah oranye 2px**, lalu teknik (600) + `F1·04 · berikutnya/selesai/belum`.
Hasil kosong: kotak bergaris putus "Belum ada sinyal yang cocok dengan “…”" + saran + tombol "Hapus pencarian".

**Tombol**: tinggi ≥ 44 (kecil 40, hanya di toolbar/panel), r-3, Geist 600 fs-3. Utama: isi `--acc`, teks
`--on-acc`. Sekunder: transparan, batas `--line-strong`. Ikon-saja: 44×44 dengan `aria-label`. Disabled:
opacity .45 + `disabled`. Fokus: outline 2px `--focus` offset 2.

**Input**: 44px, `--bg-2`, batas `--line-strong`, label di atas (600 fs-4), hint `--dim` fs-4 lewat
`aria-describedby`. Error: batas 2px `--bad`, `aria-invalid="true"`, pesan `--bad` dengan glyph `!` yang
menggantikan hint.

### 6.6 Sistem visualisasi pembelajaran (acuan Sesi 04)

Tujuan tiap viz: membuat pembaca **melihat alasan** langkah itu benar. Satu viz = satu ide inti, ditulis di
pesan langkah dalam bahasa Indonesia yang konkret ("3 + 8 = 11. Lebih besar dari target 10."), bukan narasi
umum.

**Status elemen** (berlaku sama di array, stack, grid, tabel DP, tree, graph). Setiap status punya tanda
non-warna:

| Status | Arti | Tampilan | Tanda non-warna |
|---|---|---|---|
| `kandidat` | masih mungkin jadi jawaban / ada di rentang, window, atau heap | isi `--h1`, teks `--on-h1` | garis rentang 4px `--h3` di bawah sel |
| `aktif` | baru berubah / sedang diproses di langkah ini | isi `--acc-tint`, bingkai 3px `--acc` | bingkai tebal + label pointer oranye |
| `banding` (dibandingkan) | sedang dicek di langkah ini | isi `--cmp-tint`, bingkai 2px **putus-putus** `--cmp` | garis putus-putus |
| `buang` (dibuang) | sudah dieliminasi, tidak diperiksa lagi | arsir miring 135° (`--line-strong` 1px tiap 6px), teks `--dim` | arsir + angka **dicoret** |
| `selesai` | jawaban, nilai final, jarak pasti | isi `--h4`, teks `--on-h4` | glyph ✓ di pojok kanan atas |
| (bawaan) | belum diproses | isi `--bg-2`, batas `--line-strong` | — |

Setiap viz menampilkan legenda berisi status yang dipakai (sampel 18px + label), dan elemen punya teks
tersembunyi `, indeks 4, dibandingkan, pointer hi`.

**Pointer**: label mono fs-4 (`lo`, `hi`, `mid`, `i`, `j`) dalam kotak r-1 bergaris `--line-strong` di atas
sel, dengan segitiga kecil. Pointer yang baru bergeser: isi `--acc`, teks `--on-acc`. Dua pointer di sel yang
sama ditumpuk. Indeks mono `--dim` di bawah sel.

**Player** (`Player.tsx`, generik `frames` + `render(frame)`), susunan dari atas:
1. Header: judul viz (600) + ringkasan input mono `--dim` + tombol "Ubah input" (`aria-expanded`).
2. Form input (disclosure): field berlabel + hint ("Angka terurut naik, dipisah koma, maksimal 20."), tombol
   "Jalankan". Error contoh: "Angka harus terurut naik: 2 muncul setelah 15. Urutkan dulu atau hapus angka
   itu." Batas: ≤ 20 elemen, string ≤ 20, DP ≤ 10 × 10.
3. Panggung (view) + legenda.
4. Pesan langkah: `5/12` mono `--dim` + kalimat, `aria-live="polite"`.
5. (Bila Tebak dulu aktif dan frame punya pertanyaan) panel `--bg-2`: "Tebak dulu: …" + 2–3 tombol opsi
   (44px, `aria-pressed`) → umpan balik "**Tepat.** …" (`--h4`) atau "**Belum tepat.** …" (`--bad`) dengan
   penjelasan yang sama untuk keduanya.
6. Kontrol: ⏮ ke awal, ◀ sebelumnya, ▶/⏸ putar/jeda (isi `--acc`), ▶ berikutnya, ⏭ ke akhir (tombol ikon
   44px, SVG stroke/isi `currentColor`, `aria-label` "Ke langkah pertama", "Langkah sebelumnya", "Putar"/"Jeda",
   "Langkah berikutnya", "Ke langkah terakhir"; disabled di ujung) → scrubber `<input type=range>` (min 280px,
   `accent-color: --acc`, label tersembunyi "Posisi langkah", `aria-valuetext="Langkah 8 dari 12"`) + teks
   "Langkah 8 dari 12" → kecepatan segmented `0,5× 1× 2×` (1600/800/400 ms per langkah, `aria-pressed`) →
   sakelar "Tebak dulu".
7. Petunjuk keyboard (desktop saja): "Fokus di visualizer: ← → pindah langkah, Spasi putar atau jeda, Home dan
   End ke awal atau akhir." Handler `onKeyDown` di elemen viz (`tabindex=0`, `role=group`,
   `aria-roledescription="visualisasi"`), **bukan** listener global; abaikan bila target input teks.
8. Panel bawah 2 kolom (mobile bertumpuk): "Kode Python · baris N" (baris aktif: latar `--acc-tint` + nomor
   baris oranye 600; scroll horizontal di mobile) dan "Variabel" (tabel mono; nilai yang berubah di langkah
   ini tebal + titik oranye `•`).
- Putar berhenti di akhir, dan berhenti di setiap pertanyaan bila Tebak dulu aktif. Viz tidak pernah
  autoplay. `prefers-reduced-motion`: tanpa transisi; putar tetap boleh (aksi pengguna).
- Frame (PLAN §6) ditambah: `line` (baris kode yang disorot), `states` per elemen, `question?:
  { text, options, answer, why, mask? }` (`mask`: sel aktif tampil `?` sampai dijawab).

**View primitif**:
- `ArrayView`: grid `repeat(n, minmax(0, 52px))`, sel persegi r-2 mono fs-3 (mobile fs-4, gap 3), baris
  pointer 44–52px di atas, indeks di bawah, garis rentang/window `--h3` 4px, baris kedua `--h4` untuk "terbaik".
  Panel tambahan opsional di bawah: map frekuensi (chip mono), readout teks, histogram kecil.
- `StackView`: sel ArrayView vertikal (atas = top), label "top" sebagai pointer; elemen yang di-pop berstatus
  `buang` satu langkah lalu hilang.
- `GridView`: sel 36px (mobile 28), koordinat di tepi, status sama; gelombang BFS = `kandidat` untuk frontier,
  `selesai` untuk terkunjungi, angka jarak di sel.
- `TableView` (DP): header baris/kolom tanpa kotak (huruf/indeks `--dim`; yang sedang dipakai oranye
  bergaris bawah), sel 44×40 (mobile 34) mono; belum terisi `·`, terisi `--bg-3`; sel aktif `aktif`; sumber
  nilainya `banding` dengan panah kecil (↘ diagonal, ↓ atas, → kiri); jalur jawaban `selesai`. Aturan
  rekurens ditulis mono di bawah tabel.
- `TreeView`: simpul lingkaran 44px (mobile 36), tepi 1.5px `--line-strong`, status sama, urutan kunjungan
  sebagai angka kecil mono di samping simpul.
- `GraphView`: SVG `viewBox` preset + simpul HTML berposisi persen di atasnya (`role=img`, `aria-label` berisi
  ringkasan jarak). Sisi bawaan 1.5px `--line-strong`; sisi yang dicek 3px putus-putus `--cmp` (bobot ikut
  biru berbingkai); pohon jalur terpendek 4px `--h4`. Bobot mono di tengah sisi dengan latar `--bg`. Label
  jarak (`3`, `∞`) di bawah simpul. Panel: tabel `dist` (sel berubah = `banding`, final tebal + ✓) dan
  heap/queue sebagai chip mono (teratas `aktif`, entri basi `buang` + kata "basi").
- `ChartView` (grafik pertumbuhan): sumbu log-log bawaan (n 1–10⁶, operasi 1–10¹²) dengan toggle "log /
  linear" (linear: n 1–50, operasi 0–1000). Kurva 2px `--line-strong`, kurva terpilih 3px `--acc`; label
  langsung di ujung kurva (tanpa legenda kotak). Garis anggaran putus-putus `--cmp`: "±1 dtk di Python (10⁷)"
  dan "±1 dtk di TypeScript (10⁸)". Garis vertikal n terpilih `--ink`. Kontrol: pilihan n (10, 100, 1.000,
  10⁴, 10⁵, 10⁶) dan skala. Tabel padanan: Kompleksitas | Operasi | Python | TypeScript, dengan "✓ aman",
  "! mepet", "✗ terlalu lambat" + perkiraan waktu (teks, bukan hanya warna).

**Mockup acuan di artifact** (data nyata dan sudah dihitung ulang):
- Two Pointers: `nums = [1, 3, 4, 6, 8, 11, 15]`, target 10, 12 langkah, jawaban indeks (2, 3) setelah 6
  perbandingan. Bawaan: langkah 8 (3 + 8 = 11 > 10, pertanyaan "Pointer mana yang bergerak?").
- Binary Search: `[2, 5, 8, 12, 16, 23, 38, 56, 72, 91]`, target 23, ketemu di putaran 3; histogram
  "kandidat tersisa" 10 → 5 → 2 → 1 dan catatan ⌊log₂ n⌋ + 1.
- Sliding Window: `"pwwkew"`, map frekuensi, window `lo..hi`, terbaik `"wke"` panjang 3.
- Dijkstra: graph 6 simpul 9 sisi dari A; langkah bawaan relaksasi B → D (3 + 5 = 8 < 10), entri heap basi
  `(4, B)` terlihat; hasil A0 B3 C2 D8 E10 F13.
- Tabel DP LCS: `"ABCBDAB"` × `"BDCABA"`, isi sel demi sel, jalur balik LCS `"BCBA"` (panjang 4).
- Grafik Big-O: n = 10⁵ → O(n log n) ≈ 1,7 juta operasi (aman), O(n²) 10 miliar (terlalu lambat).

### 6.7 Microcopy (final)

- Tombol: "Lanjutkan F1·04", "Mulai F0·01", "Lihat roadmap", "Baca cara belajar", "Ekspor progres", "Impor
  progres", "Tandai lesson selesai", "Salin" → "Tersalin", "Buka", "Ubah input"/"Tutup", "Jalankan", "Lihat
  kode 3Sum", "Hapus pencarian", "Cari", "Menu", "Tema: gelap"/"Tema: terang".
- Beranda: H1 "Papan latihan"; lede "Tiap kotak satu lesson, tiap baris satu fase. Kotak makin pekat saat
  latihannya kamu centang."; angka "lesson selesai", "latihan dicentang", "Fase 1"; "Berikutnya"; "Ulas lagi" +
  "Selesai lebih dari seminggu lalu. Kerjakan ulang satu latihannya tanpa melihat catatan."
- Roadmap: "9 dari 59 lesson selesai, 27 dari 360 latihan dicentang. Angka kecil di kotak: latihan dicentang
  dari total."; status "Progres diimpor: 9 lesson, 27 latihan."; error impor: "File ini bukan ekspor DSA Dojo.
  Pilih file .json yang dibuat tombol Ekspor progres."; info "Progres disimpan di browser ini. Ekspor ke file
  sebelum ganti perangkat atau membersihkan data browser."
- Viz: pesan langkah selalu angka nyata + akibatnya; pertanyaan diawali "Tebak dulu:"; umpan balik "Tepat." /
  "Belum tepat." + alasan; validasi menyebut aturan + cara memperbaiki.
- Data contoh di desain diberi label "Data contoh"; di situs nyata label itu tidak ada.

### 6.8 Tema highlight kode (Expressive Code)

Satu tema kustom per mode, dibangun dari token: latar `--bg-2`, teks `--ink`, nomor baris `--cm`, bingkai
`--line` r-4, tab terpilih `--bg-3`, keyword `--kw`, fungsi/pemanggilan `--fn`, string `--str`, angka dan
konstanta `--num`, komentar `--cm` italic, operator/punctuation `--ink`. Baris yang ditandai (`mark`) memakai
`--acc-tint` + nomor oranye, sama dengan sorotan baris di Player. Font Geist Mono 14px, line-height 1.7.
Tombol salin bawaan EC diganti/diselaraskan dengan tombol "Salin" (6.5).

### 6.9 Audit aksesibilitas (WCAG 2.1 AA, Sesi 02) dan perbaikan

| # | Temuan | Kriteria | Perbaikan di desain final |
|---|---|---|---|
| 1 | Oranye terang `#c24f0c` di `--bg-2` 4.41:1 | 1.4.3 | `--acc` terang jadi `#ad4609` (≥ 4.9 di semua latar) |
| 2 | Teks putih di `--h3` terang 3.5:1 | 1.4.3 | `--on-h3` terang = `--ink` (5.2) |
| 3 | Batas input/tombol `--line` 1.3:1 | 1.4.11 | token baru `--line-strong` ≥ 3.2:1 untuk semua batas kontrol |
| 4 | Sel papan mobile 24px sebagai link | 2.5.5 / aturan 44px | sel mobile bukan link; navigasi lewat tombol 44px dan tile Roadmap 44px |
| 5 | Slot kosong papan = link tanpa nama | 4.1.2 | jadi `<span aria-hidden>` |
| 6 | Tooltip `title` tidak terbaca di sentuh/pembaca layar | 1.3.1 | `aria-label` lengkap per sel; Roadmap menulis `x/y` sebagai teks |
| 7 | Status viz hanya warna | 1.4.1 | tiap status punya bentuk (bingkai tebal, putus-putus, arsir+coret, ✓, garis rentang) + legenda + teks tersembunyi |
| 8 | Arsir "dibuang" terlalu samar di terang | 1.4.11 | arsir memakai `--line-strong` |
| 9 | Baris kode aktif hanya latar | 1.4.1 | nomor baris oranye tebal + "baris N" di judul panel |
| 10 | Kontrol viz perlu keyboard tanpa jebakan | 2.1.1, 2.1.2 | handler di elemen viz saja, semua tombol native, scrubber `range` |
| 11 | Pesan langkah tidak diumumkan | 4.1.3 | `aria-live="polite"` di pesan dan umpan balik |
| 12 | Gerak | 2.3.3 (AAA) / §5 | tanpa autoplay; transisi mati di `prefers-reduced-motion` |
| 13 | Error form | 3.3.1, 3.3.2 | label, hint, `aria-invalid`, pesan teks + ikon, batas 2px |
| 14 | `[aria-current]` tertangkap juga untuk `="false"` | 4.1.2 | CSS memakai `[aria-current="page"]` |
| 15 | Grafik Big-O & graph SVG | 1.1.1 | `role=img` + ringkasan; tabel padanan / tabel `dist` sebagai teks |

Fokus terlihat (2px `--focus`, offset 2) di semua kontrol; urutan fokus mengikuti urutan baca. Ukuran
minimum target 44×44 kecuali chip/tombol kecil 40px di dalam panel (masih ≥ 24px, WCAG 2.2 2.5.8).

### 6.10 Kritik mandiri (design-critique) dan risiko yang tersisa

- **Yang berhasil:** progres lesson dan latihan terbaca sekali pandang; oranye hanya untuk "berikutnya" dan
  "aktif", jadi mata langsung ke langkah selanjutnya; viz memperlihatkan alasan (kandidat yang dibuang,
  sumber nilai DP, entri heap basi, anggaran waktu), bukan hanya gerak.
- **Risiko:** papan mirip grafik kontribusi GitHub (dijaga dengan label fase, kode lesson, dan tidak ada
  kalender); hijau di gelap tidak boleh lebih terang dari `--h4`; panel viz cukup tinggi (±1000px desktop),
  jadi di lesson panel kode/variabel bisa dibuat bisa dilipat bila terasa panjang; label kurva Big-O rapat di
  mobile (masih terbaca, cek ulang saat implementasi).
- Hal yang dicek di layar: desktop 1280 dan mobile 390, gelap dan terang, untuk semua layar dan 6 viz.

### 6.11 Catatan revisi pemilik (wajib saat implementasi, 2026-12-03)

Canvas final dianggap **rancangan maksimal**, bukan isi yang harus tampil semua. Prinsip yang menang bila
canvas dan catatan ini berbeda: **sederhana, tapi tetap berkesan** (UI/UX tetap "nendang").

**1. Kurangi informasi (progressive disclosure).** Pembelajar baru tidak boleh dihadapkan pada halaman rumit.
- Beranda versi awal: satu sapaan, satu tombol "Lanjutkan/Mulai", papan fase. Blok "Ulas lagi", angka
  latihan, dan elemen tambahan hanya tampil setelah ada progres atau lewat pengaturan, bukan di kunjungan pertama.
- Setiap layar punya **satu hal utama**. Elemen sekunder (statistik, filter, legenda) dilipat atau dipindah
  ke halaman lain. Bila ragu, buang dulu; tambah lagi bila terbukti perlu.
- Halaman lesson: urutan 8 bagian tetap, tetapi bagian sekunder (jebakan lanjut, daftar sinyal panjang,
  latihan di atas 5 soal) bisa dilipat. Hindari dinding teks.
- Cheatsheet dan Pattern Finder: tampil ringkas dulu, detail muncul saat diklik.

**2. Visualizer: lebih hidup, lebih tenang.** Tujuannya paham, bukan menampilkan semua kontrol.
- Default ringkas: hanya area visual + kontrol inti (mundur, putar/jeda, maju) + satu kalimat penjelasan per
  langkah. **Legenda, panel variabel, kecepatan, scrubber, "Tebak dulu" tertutup secara bawaan** (satu tombol
  "Detail" untuk membukanya). Tidak ada tombol yang tidak terang gunanya.
- Legenda status dibuat jelas dengan bahasa awam atau dihilangkan; tanda visual (bingkai, garis putus, coretan)
  harus bisa dipahami tanpa membaca legenda. Satu legenda kecil, bukan daftar 5 status.
- Animasi harus terasa hidup, bukan polos dan kaku: transisi bergerak antar langkah (elemen bergeser/menyala,
  pointer meluncur, nilai berubah dengan easing, jejak elemen yang dibuang memudar), jeda kecil yang wajar,
  fokus kamera pada bagian yang berubah. Tetap hormati `prefers-reduced-motion` (ganti dengan perubahan instan
  + penanda). Gerak memberi makna (sebab → akibat), bukan hiasan.
- Batas beban kognitif: pada satu langkah, tampilkan paling banyak satu penjelasan dan satu hal yang berubah
  paling menonjol. Tombol "Tebak dulu" opsional, tidak muncul sampai pembelajar membuka Detail.
- Sesi 04 menyesuaikan §6.6 mengikuti poin ini (mode "ringkas" sebagai default, "detail" sebagai tambahan) dan
  boleh menyempurnakan tampilan saat implementasi; hasilnya dicek ulang oleh pemilik di lesson acuan f1-03.
