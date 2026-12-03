# CHECKLIST — Eksekusi per Sesi Agent

**Rilis agile/bertahap** (keputusan pemilik 2026-12-03, `PLAN.md §13`): rilis 0.1 = web bisa dipakai + kursus
wajib/awal + visualizer (Sesi 03, 04, 05, 06, dan Fase 2 dari 07, plus Beranda/Roadmap sederhana). Lainnya
(Fase 3–9, Cheatsheet, Pattern Finder, Playground) ditambah bertahap dan otomatis ter-deploy tiap merge.
Urutan prioritas sesi: 03 → 04 → 05 → 06 → 07 (f2 dulu) → 08 → 09 → 10 → 11 → 12 → 13 → 14 → 15/16 (polish).
Kolom "Hari" di tabel hanya perkiraan awal.

Prompt untuk setiap sesi agent baru:

> Baca `CLAUDE.md`, lalu kerjakan sesi berikutnya yang belum selesai di `CHECKLIST.md`.

Untuk lane paralel, sebutkan lane-nya:

> Baca `CLAUDE.md`, lalu kerjakan **Sesi 07** di `CHECKLIST.md`.

Status: ⬜ belum · 🟡 sedang/sebagian · ✅ selesai · ⛔ menunggu keputusan pemilik

## Ringkasan

| Hari | # | Sesi | Jenis | Bergantung | Status |
|---|---|---|---|---|---|
| — | 00 | Plan & dokumen | — | — | ✅ |
| H1 | 01 | Scaffold, tooling, CI, deploy HF | berurutan | 00 | 🟡 |
| H1 | 02 | Desain UI di artifact (gate persetujuan pemilik) | berurutan | 01* | ✅ |
| H1 | 03 | Implementasi design system + komponen konten + progress | berurutan | 02 | 🟡 |
| H2 | 04 | Viz framework + semua view primitif + lesson acuan f1-03 | berurutan | 03 | ⬜ |
| H2 | 05 | Lane: Fase 0 Fondasi (6) + Mulai di sini | paralel | 04 | ⬜ |
| H2 | 06 | Lane: Fase 1 Linear (8 sisa) + Deque/ListNode | paralel | 04 | ⬜ |
| H2 | 07 | Lane: Fase 2 + Fase 3 (7) | paralel | 04 | ⬜ |
| H2 | 08 | Lane: Fase 4 Tree (5) + Heap/Trie/TreeNode | paralel | 04 | ⬜ |
| H2 | 09 | Lane: Fase 5 Graph (7) + DSU | paralel | 04 | ⬜ |
| H3 | 10 | Lane: Fase 6 Greedy (3) + f9-01, f9-03 | paralel | 04 | ⬜ |
| H3 | 11 | Lane: Fase 7A DP (f7-01..05) | paralel | 04 | ⬜ |
| H3 | 12 | Lane: Fase 7B DP (f7-06..10) | paralel | 04 | ⬜ |
| H3 | 13 | Lane: Fase 8A (f8-01..04) + Fenwick/SegTree/SortedList/Combinatorics | paralel | 04 | ⬜ |
| H3 | 14 | Lane: Fase 8B (f8-05..08) + SparseTable/BinaryLifting | paralel | 04 | ⬜ |
| H4 | 15 | Integrasi: f9-02, f9-04, Roadmap papan latihan, Cheatsheet, Pattern Finder, Beranda final | berurutan | 05–14 | ⬜ |
| H4 | 16 | QA & **rilis v1.0** | berurutan | 15 | ⬜ |
| v1.1 | 17 | Playground / code runner | setelah rilis | 16 | ⬜ |
| v1.1 | 18 | Visualizer sisanya | setelah rilis | 16 | ⬜ |
| v1.1 | 19 | Verifikasi semua link soal + polish performa | setelah rilis | 16 | ⬜ |

\* Sesi 02 bisa jalan bersamaan dengan Sesi 01 (artifact tidak menyentuh repo), tapi hasilnya dicatat
ke repo setelah 01 di-merge.

**Aturan lane paralel (05–14):** satu lane = satu sesi agent = satu branch `lane/sNN-<slug>` = satu PR.
Sentuh hanya folder milik lane itu (lesson fase-nya, `snippets/fN/`, `snippets/toolkit/<item>/`, viz
khusus topiknya, `docs/log/SNN.md`). Di `CHECKLIST.md` ubah **hanya** bagian sesi sendiri + status di
tabel. Jangan ubah komponen bersama; kalau butuh perubahan di komponen bersama, catat di log sebagai
permintaan untuk Sesi 15.

---

## Sesi 01 — Scaffold, tooling, CI, deploy HF
Status: 🟡 (menunggu ⛔ `HF_TOKEN` untuk deploy pertama)

- [x] Inisialisasi Astro + Starlight (versi stabil terbaru) di root repo, TypeScript strict.
- [x] Tambah `@astrojs/react`, React, Vitest, Prettier (+ plugin astro).
- [x] `pyproject.toml` (pytest `--import-mode=importlib`, testpaths `snippets`, ruff) + `requirements-dev.txt`.
- [x] `snippets/conftest.py` dengan helper memuat modul snippet dari path relatif file test.
- [x] Snippet contoh `snippets/_example/add.py|.ts` + test keduanya (membuktikan pipeline).
- [x] Script npm: `dev`, `build`, `preview`, `check` (astro check + tsc --noEmit), `test`, `test:ts`, `test:py`,
      `lint`, `format`.
- [x] `astro.config.mjs`: title "DSA Dojo", locale `id`, `site: https://petanihandal-ocr-services.hf.space`,
      base `/`, sidebar autogenerate per folder fase (`fase-0-fondasi` … `fase-9-strategi`) + grup
      "Referensi" (Roadmap, Cheatsheet, Toolkit, Pattern Finder, Playground).
- [x] Satu `index.mdx` per fase (ringkasan fase + daftar lesson yang akan datang dari PLAN §8).
- [x] Beranda & halaman referensi placeholder (tampilan default dulu; desain menyusul di Sesi 03).
- [x] `.gitignore`, `.nvmrc` (22), README diperbarui (cara menjalankan).
- [x] `.github/workflows/ci.yml`: Node 22 + Python 3.12 → install → check → lint → test → build (push & PR).
- [x] Deploy HF sesuai `docs/DEPLOY_HF.md`: `deploy/hf/README.md`, `deploy/hf/Dockerfile`,
      `.github/workflows/deploy-hf.yml` (build → bundle → `hf upload` ke `PetaniHandal/ocr-services`,
      hapus file lama app Hoax Tracer, `concurrency`, smoke test URL).
- [x] Uji image Docker secara lokal bila Docker tersedia (`docker build` + `curl localhost:7860`); kalau
      tidak tersedia, uji `npx serve@14 dist --listen 7860` dan catat.
- [ ] ⛔ Langkah manual pemilik (tulis jelas di log & ringkasan akhir sesi): GitHub secret `HF_TOKEN`;
      opsional hapus secrets lama dan lepas bucket `/data` di Space.
- [ ] Semua quality gate lolos; setelah `HF_TOKEN` ada, deploy pertama sukses dan URL menampilkan situs.

**DoD:** CI hijau, situs kerangka live di https://petanihandal-ocr-services.hf.space.

---

## Sesi 02 — Desain UI di artifact
Status: ✅

Ikuti `docs/DESIGN.md §1` dengan tepat.

- [x] Panggil artifact `guide` (`intent: "design"`, lalu topik `design`); muat skill `design:design-system`,
      `design:ux-copy`, `design:design-critique`, `design:accessibility-review`.
- [x] 2–3 arah visual (DESIGN §4) untuk layar Beranda, masing-masing dikritik dengan
      `design:design-critique` dan diperiksa terhadap aturan anti-slop (DESIGN §5).
- [x] ⛔ Pemilik memilih arah (putaran 2: C "Papan latihan", 2026-12-03).
- [x] Kembangkan arah terpilih ke semua layar wajib (DESIGN §3): desktop, mobile, terang, gelap.
- [x] Sistem visualisasi pembelajaran (Player, view primitif, status, pointer, sorotan kode, "Tebak dulu")
      + mockup Two Pointers, Binary Search, Sliding Window, Dijkstra, tabel DP LCS, grafik Big-O.
- [x] Microcopy final bahasa Indonesia lewat `design:ux-copy`.
- [x] Audit `design:accessibility-review` → perbaiki temuan.
- [x] Token & spesifikasi komponen ditulis ke `docs/DESIGN.md §6` (+ link artifact).
- [x] ⛔ Pemilik menyetujui desain final (2026-12-03: disetujui sebagai rancangan dengan catatan revisi, lihat
      `docs/DESIGN.md §6.11`; revisi diterapkan saat implementasi Sesi 03–04).

**DoD:** DESIGN §6 terisi lengkap, cukup jelas untuk diimplementasi tanpa melihat artifact.

---

## Sesi 03 — Implementasi design system + komponen konten
Status: 🟡 (token/CSS, tema kode, komponen konten, Beranda sederhana selesai; sisa: `PageTitle`/`Sidebar` ber-progres, `ProblemList`, `LessonDone`)

- [x] `src/styles/tokens.css` dari DESIGN §6 + override CSS Starlight (warna, tipe, sidebar, header, tabel,
      Aside, tabs, code block); font self-host via `@fontsource`.
- [ ] Override komponen Starlight yang perlu (mis. `PageTitle` untuk header lesson + strip fase, `Sidebar`, `Hero`
      beranda) sesuai desain. (Sudah: `SiteTitle`, Beranda sederhana. Sisa: `PageTitle`, `Sidebar`.)
- [x] Tema Expressive Code sesuai token.
- [x] Extend schema `src/content.config.ts` (PLAN §5.2).
- [x] `Snippet.astro`, `CodeTabs.astro` (`<Tabs syncKey="lang">`), `ComplexityTable.astro`, `Signals.astro`,
      `Pitfalls.astro`.
- [x] `src/lib/progress.ts` (PLAN §5.4) + test.
- [ ] `ProblemList.tsx`, `LessonDone.tsx` (memakai `src/lib/progress.ts`).
- [x] Halaman Toolkit otomatis dari `snippets/toolkit/*/meta.json` (nama, deskripsi, kompleksitas, snippet).
- [x] `scripts/new-lesson.mjs` dan `scripts/check-problems.mjs` (dijalankan di `npm run check`).
- [x] Halaman demo sementara (`/dev/komponen/`) memakai semua komponen; screenshot Playwright 375px & 1280px, terang & gelap,
      bandingkan dengan artifact; jalankan `design:design-critique` pada hasil implementasi.

**DoD:** tampilan situs sesuai artifact yang disetujui; deploy HF terbarui.

---

## Sesi 04 — Viz framework + view primitif + lesson acuan
Status: ⬜

Semua view primitif dibuat di sini supaya lane paralel tidak menyentuh komponen bersama.

- [x] `Player.tsx` (PLAN §6, DESIGN §6.11 ringkas bawaan + Detail): kontrol, kecepatan, slider posisi, keyboard,
      panel message/vars, responsif, `prefers-reduced-motion` (branch `s04-viz`).
- [x] View: `ArrayView`, `StackView`, `GridView`, `TableView` (DP), `TreeView`, `GraphView` (SVG, koordinat
      preset) — masing-masing dengan halaman demo/story kecil dan test logika helper-nya.
- [ ] **Lesson acuan f1-03 Two Pointers** lengkap (8 bagian, snippet + test, `TwoPointersViz` + test
      algoritma). Ini contoh baku untuk semua lane.
- [x] Perbarui `docs/LESSON_TEMPLATE.mdx` (bagian API viz) sesuai API komponen final.
- [x] Hapus halaman demo sementara dari navigasi (`/dev/viz/` tidak di sidebar) (boleh tetap di `/dev/` yang tidak tampil di sidebar).

**DoD:** f1-03 sempurna di mobile & desktop, progress tersimpan setelah reload → **lane 05–14 boleh mulai**.

---

## Sesi 05 — Lane: Fase 0 Fondasi
Status: ⬜ · Branch: `lane/s05-fase-0`

- [ ] `mulai-di-sini.mdx`.
- [ ] f0-01 Big-O & Membaca Constraint (**viz prioritas**: grafik pertumbuhan + kalkulator estimasi + kuis).
- [ ] f0-02 Python untuk CP.
- [ ] f0-03 TypeScript untuk CP.
- [ ] f0-04 Input/Output HackerRank vs LeetCode.
- [ ] f0-05 Rekursi & Call Stack.
- [ ] f0-06 Matematika Dasar.
- [ ] Toolkit: `fast_io` (py/ts), `mulmod` (ts).

## Sesi 06 — Lane: Fase 1 Linear
Status: ⬜ · Branch: `lane/s06-fase-1`

- [ ] f1-01 Array, String & Matrix.
- [ ] f1-02 Hashing.
- [ ] f1-04 Sliding Window (**viz prioritas**).
- [ ] f1-05 Prefix Sum & Difference Array.
- [ ] f1-06 Stack.
- [ ] f1-07 Monotonic Stack (**viz prioritas**).
- [ ] f1-08 Queue, Deque & Monotonic Deque.
- [ ] f1-09 Linked List.
- [ ] Toolkit: `deque` (ts), `list_node` (py/ts).

## Sesi 07 — Lane: Fase 2 + Fase 3
Status: ⬜ · Branch: `lane/s07-fase-2-3`

- [ ] f2-01 Algoritma Sorting.
- [ ] f2-02 Custom Sort & Sorting sebagai Teknik.
- [ ] f2-03 Binary Search (**viz prioritas**).
- [ ] f2-04 Binary Search on Answer.
- [ ] f3-01 Divide & Conquer.
- [ ] f3-02 Backtracking Dasar (**viz prioritas**: pohon keputusan).
- [ ] f3-03 Backtracking Lanjut & Pruning.

## Sesi 08 — Lane: Fase 4 Tree
Status: ⬜ · Branch: `lane/s08-fase-4`

- [ ] f4-01 Binary Tree & Traversal (**viz prioritas**).
- [ ] f4-02 BST.
- [ ] f4-03 Heap / Priority Queue (**viz prioritas**).
- [ ] f4-04 Trie.
- [ ] f4-05 Pola DFS pada Tree Umum.
- [ ] Toolkit: `min_heap` (ts), `trie` (py/ts), `tree_node` (py/ts, format LeetCode).

## Sesi 09 — Lane: Fase 5 Graph
Status: ⬜ · Branch: `lane/s09-fase-5`

- [ ] f5-01 Representasi Graph, DFS & BFS (**viz prioritas**).
- [ ] f5-02 BFS Shortest Path, Grid & State Space.
- [ ] f5-03 Topological Sort & DAG.
- [ ] f5-04 Union-Find.
- [ ] f5-05 Shortest Path Berbobot (**viz prioritas**: Dijkstra).
- [ ] f5-06 Minimum Spanning Tree.
- [ ] f5-07 Graph Lanjut.
- [ ] Toolkit: `dsu` (py/ts, test acak vs brute force).

## Sesi 10 — Lane: Fase 6 Greedy + Strategi (sebagian)
Status: ⬜ · Branch: `lane/s10-fase-6-9`

- [ ] f6-01 Greedy & Cara Membuktikannya.
- [ ] f6-02 Interval & Sweep Line.
- [ ] f6-03 Greedy + Heap.
- [ ] f9-01 Framework Menghadapi Soal Baru.
- [ ] f9-03 Debugging, Stress Testing & Performa (+ snippet stress test py/ts).

## Sesi 11 — Lane: Fase 7A DP
Status: ⬜ · Branch: `lane/s11-fase-7a`

- [ ] f7-01 Cara Berpikir DP (**viz prioritas**: tabel DP).
- [ ] f7-02 DP 1D.
- [ ] f7-03 DP Grid & 2D.
- [ ] f7-04 Knapsack.
- [ ] f7-05 DP String & Sequence (**viz prioritas**: LCS).

## Sesi 12 — Lane: Fase 7B DP
Status: ⬜ · Branch: `lane/s12-fase-7b`

- [ ] f7-06 Interval DP.
- [ ] f7-07 Bitmask DP.
- [ ] f7-08 DP on Tree & Rerooting.
- [ ] f7-09 Digit DP & Counting DP.
- [ ] f7-10 DP State Machine & Optimasi DP.

## Sesi 13 — Lane: Fase 8A
Status: ⬜ · Branch: `lane/s13-fase-8a`

- [ ] f8-01 Bit Manipulation.
- [ ] f8-02 Number Theory & Kombinatorika.
- [ ] f8-03 Fenwick Tree.
- [ ] f8-04 Segment Tree.
- [ ] Toolkit: `fenwick`, `seg_tree`, `lazy_seg_tree`, `sorted_list`, `combinatorics`, `mod_pow` (py/ts,
      test acak vs brute force).

## Sesi 14 — Lane: Fase 8B
Status: ⬜ · Branch: `lane/s14-fase-8b`

- [ ] f8-05 Sparse Table, Sqrt Decomposition & Query Offline.
- [ ] f8-06 LCA & Binary Lifting.
- [ ] f8-07 String Algorithms.
- [ ] f8-08 Teknik Lanjut Lainnya.
- [ ] Toolkit: `sparse_table`, `binary_lifting` (py/ts).

---

## Sesi 15 — Integrasi & halaman global
Status: ⬜

- [ ] Pastikan semua PR lane 05–14 sudah merge; selesaikan permintaan komponen bersama dari log lane.
- [ ] f9-02 Peta Pola dan f9-04 Studi Kasus Soal Hard & Rencana Latihan 12 Minggu.
- [ ] `RoadmapDashboard.tsx`: **papan latihan** sesuai desain (59 kotak dari content collection, level dari
      latihan dicentang), progress per fase, export/import progress.
- [ ] `PatternFinder.tsx`: gabungkan `signals` + `tags` semua lesson saat build; search + filter → link lesson.
- [ ] `cheatsheet.mdx`: tabel constraint, kompleksitas operasi DS (Python vs TS), indeks semua template.
- [ ] Beranda final sesuai desain: papan latihan + "Lanjutkan <lesson berikutnya>" + "Ulas lagi".
- [ ] Indeks tiap fase diperbarui (link semua lesson, estimasi waktu total).

## Sesi 16 — QA & rilis v1.0
Status: ⬜

- [ ] Audit semua lesson terhadap DoD (PLAN §10); tabel audit di `docs/log/S16.md`; perbaiki yang gagal.
- [ ] Link internal tanpa 404; `check-problems` bersih; tidak ada soal premium/duplikat; soal `verified: false`
      dicek bila network memungkinkan.
- [ ] `design:accessibility-review` + `design:design-critique` pada 5 halaman representatif; perbaiki temuan.
- [ ] Mobile 360px & dark mode di semua jenis halaman; tidak ada scroll horizontal.
- [ ] Search (Pagefind) bekerja untuk istilah Indonesia & Inggris.
- [ ] Deploy HF terbaru, smoke test URL publik, cek cold start setelah Space tidur.
- [ ] Tag `v1.0.0`, catatan rilis di README.

---

## Backlog v1.1

### Sesi 17 — Playground / Code Runner
- [ ] Worker Python: Pyodide lazy-load dari CDN, `sys.stdin` dari textarea, tangkap stdout/stderr.
- [ ] Worker TS: strip tipe (Sucrase), jalankan di Worker dengan helper input ala HackerRank, tangkap
      `console.log`.
- [ ] Timeout 5 detik (terminate worker), pesan error yang ramah, fallback bila CDN gagal.
- [ ] Halaman `playground.mdx` + tombol "Coba di Playground" di `<CodeTabs>`.

### Sesi 18 — Visualizer sisanya
- [ ] Viz untuk lesson bertanda "Viz" di PLAN §8 yang belum dibuat di v1.0.

### Sesi 19 — Verifikasi soal & performa
- [ ] Verifikasi semua URL soal (ubah `verified: true`), ganti yang tidak valid.
- [ ] Lighthouse ≥ 90 di semua kategori untuk halaman beranda, lesson, roadmap.

---

## Session Log

Satu file per sesi di `docs/log/SNN.md` (supaya lane paralel tidak bentrok). Format:

```
# Sesi NN — YYYY-MM-DD
- Dikerjakan: ...
- Keputusan: ...
- Belum beres / known issues: ...
- Permintaan untuk sesi lain (mis. komponen bersama): ...
- Handoff untuk sesi berikutnya: ...
```
