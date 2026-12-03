# CHECKLIST — Eksekusi per Sesi Agent

Cara pakai: setiap sesi agent baru cukup diberi prompt:

> Baca `CLAUDE.md`, lalu kerjakan sesi berikutnya yang belum selesai di `CHECKLIST.md`.

Status: ⬜ belum · 🟡 sedang/sebagian · ✅ selesai

| # | Sesi | Status |
|---|---|---|
| 00 | Plan & dokumen (sesi ini) | ✅ |
| 01 | Scaffold proyek, tooling, CI/CD | ⬜ |
| 02 | Komponen inti + visualizer framework + lesson acuan f1-03 | ⬜ |
| 03 | Fase 0 — Fondasi (6 lesson) + halaman Mulai di sini | ⬜ |
| 04 | Fase 1A — f1-01, f1-02, f1-04, f1-05 | ⬜ |
| 05 | Fase 1B — f1-06 s/d f1-09 + toolkit Deque | ⬜ |
| 06 | Fase 2 — Searching & Sorting (4 lesson) | ⬜ |
| 07 | Fase 3 — Divide & Conquer, Backtracking (3 lesson) | ⬜ |
| 08 | Fase 4 — Tree (5 lesson) + toolkit Heap/Trie/tree helper | ⬜ |
| 09 | Fase 5A — f5-01 s/d f5-03 + GraphView/GridView | ⬜ |
| 10 | Fase 5B — f5-04 s/d f5-07 + toolkit DSU | ⬜ |
| 11 | Fase 6 — Greedy (3 lesson) | ⬜ |
| 12 | Fase 7A — DP f7-01 s/d f7-05 + TableView | ⬜ |
| 13 | Fase 7B — DP f7-06 s/d f7-10 | ⬜ |
| 14 | Fase 8A — f8-01 s/d f8-04 + toolkit Fenwick/SegTree/SortedList/Combinatorics | ⬜ |
| 15 | Fase 8B — f8-05 s/d f8-08 + toolkit SparseTable/BinaryLifting | ⬜ |
| 16 | Fase 9 + Cheatsheet + Pattern Finder + Roadmap dashboard + Beranda final | ⬜ |
| 17 | Playground / Code Runner (Pyodide + TS) | ⬜ |
| 18 | QA menyeluruh, polish, deploy final | ⬜ |

---

## Sesi 01 — Scaffold proyek, tooling, CI/CD
Status: ⬜

- [ ] Inisialisasi Astro + Starlight (versi stabil terbaru) di root repo, TypeScript strict.
- [ ] Tambah `@astrojs/react`, React, Vitest, Prettier (+ plugin astro), konfigurasi `tsconfig` strict.
- [ ] `pyproject.toml` (pytest `--import-mode=importlib`, testpaths `snippets`, konfigurasi ruff) +
      `requirements-dev.txt`.
- [ ] `snippets/conftest.py` dengan helper untuk memuat modul snippet berdasarkan path relatif file test.
- [ ] Contoh snippet dummy `snippets/_example/add.py|.ts` + test keduanya (untuk membuktikan pipeline).
- [ ] Script npm: `dev`, `build`, `preview`, `check` (astro check + tsc --noEmit), `test` (vitest run +
      pytest), `test:ts`, `test:py`, `lint` (prettier --check + ruff check), `format`.
- [ ] `astro.config.mjs`: title "DSA Dojo", locale default `id`, sidebar autogenerate per folder fase
      (`fase-0-fondasi` … `fase-9-strategi`) + grup "Referensi" (Roadmap, Cheatsheet, Toolkit, Pattern
      Finder, Playground), `site` & `base` untuk GitHub Pages (pakai nama repo `coding-manuwal`).
- [ ] Buat folder fase dengan satu halaman `index.mdx` per fase (ringkasan fase + daftar lesson yang
      akan datang, ambil dari PLAN §8).
- [ ] Beranda sederhana (`index.mdx`, template splash Starlight) dengan pitch + tombol "Mulai di sini".
- [ ] Halaman referensi placeholder: `roadmap`, `cheatsheet`, `toolkit`, `pattern-finder`, `playground`
      (konten "segera hadir").
- [ ] `src/styles/custom.css`: warna aksen, font yang nyaman dibaca, lebar konten.
- [ ] `.gitignore`, `.nvmrc` (22), `README.md` (deskripsi singkat, cara menjalankan, link ke PLAN/CHECKLIST).
- [ ] `.github/workflows/ci.yml`: setup Node 22 + Python 3.12 → install → check → lint → test → build
      (di push & pull request).
- [ ] `.github/workflows/deploy.yml`: deploy ke GitHub Pages saat push ke `main`.
- [ ] Catat di Session Log: langkah manual yang perlu user lakukan (aktifkan Pages: Settings → Pages →
      Source "GitHub Actions").
- [ ] Semua quality gate lolos.

**DoD:** `npm run build` sukses, situs menampilkan sidebar 10 fase + grup referensi, CI hijau.

---

## Sesi 02 — Komponen inti, visualizer framework, lesson acuan
Status: ⬜

- [ ] Extend schema di `src/content.config.ts` sesuai PLAN §5.2 (`lesson`, `signals`, `problems`), semua
      field opsional untuk halaman non-lesson tapi divalidasi bila ada.
- [ ] `Snippet.astro`: ambil isi file dari `snippets/` via `import.meta.glob` (`?raw`, eager, kecualikan file
      test), hapus kata `export ` di TS saat render, error jelas kalau path tidak ada.
- [ ] `CodeTabs.astro`: Starlight `<Tabs syncKey="lang">` berisi tab Python & TypeScript (pilihan bahasa
      tersinkron & diingat di seluruh situs).
- [ ] `ComplexityTable.astro`, `Signals.astro`, `Pitfalls.astro` (berbasis Starlight `Aside`/card).
- [ ] `src/lib/progress.ts` sesuai PLAN §5.4 + unit test.
- [ ] `ProblemList.tsx` (baca `problems` frontmatter, kelompok per difficulty, checkbox tersimpan, badge
      platform, link buka tab baru) dan `LessonDone.tsx`.
- [ ] Viz framework: `Player.tsx` + `ArrayView.tsx` sesuai PLAN §6 (kontrol, kecepatan, keyboard,
      panel message/vars, responsif).
- [ ] `scripts/new-lesson.mjs` (`npm run new:lesson -- f1-04 sliding-window`) membuat MDX dari template +
      folder snippet.
- [ ] `scripts/check-problems.mjs`: validasi URL (domain leetcode.com/hackerrank.com, format), duplikat,
      difficulty valid; jalankan di `npm run check`.
- [ ] **Lesson acuan f1-03 Two Pointers** lengkap (8 bagian, semua snippet + test, `TwoPointersViz` +
      test algoritma) → menjadi contoh baku untuk semua sesi berikutnya.
- [ ] Perbarui `docs/LESSON_TEMPLATE.mdx` bila ada penyesuaian API komponen.
- [ ] Cek tampilan mobile (375px) & dark mode (screenshot Playwright, simpan di Session Log sebagai catatan
      saja — jangan commit screenshot).

**DoD:** f1-03 tampil sempurna, semua komponen dipakai di dalamnya, progress tersimpan setelah reload.

---

## Sesi 03 — Fase 0: Fondasi
Status: ⬜

- [ ] `mulai-di-sini.mdx`: cara belajar, urutan, aturan buntu 30–45 menit, cara pakai latihan & progress.
- [ ] f0-01 Big-O & Membaca Constraint (+ viz grafik pertumbuhan + kalkulator estimasi + kuis kecil).
- [ ] f0-02 Python untuk CP.
- [ ] f0-03 TypeScript untuk CP.
- [ ] f0-04 Input/Output HackerRank vs LeetCode.
- [ ] f0-05 Rekursi & Call Stack (+ viz call stack / pohon rekursi).
- [ ] f0-06 Matematika Dasar.
- [ ] Toolkit: fast I/O template (py/ts), `mulmod` TS → tampilkan di `toolkit.mdx`.

**DoD:** 6 lesson memenuhi DoD per lesson (PLAN §10).

---

## Sesi 04 — Fase 1A
Status: ⬜

- [ ] f1-01 Array, String & Matrix (+ viz rotasi/spiral).
- [ ] f1-02 Hashing (+ viz Two Sum).
- [ ] f1-04 Sliding Window (+ viz).
- [ ] f1-05 Prefix Sum & Difference Array (+ viz).
- [ ] Tambah view `GridView.tsx` jika dibutuhkan untuk spiral (bisa dipakai ulang di fase graph).

---

## Sesi 05 — Fase 1B
Status: ⬜

- [ ] `StackView.tsx`.
- [ ] f1-06 Stack (+ viz).
- [ ] f1-07 Monotonic Stack (+ viz).
- [ ] f1-08 Queue, Deque & Monotonic Deque (+ viz).
- [ ] f1-09 Linked List (+ viz reverse).
- [ ] Toolkit: `Deque` TS + test; helper `ListNode` / build list dari array (py & ts).
- [ ] Halaman indeks Fase 1 diperbarui (link semua lesson).

---

## Sesi 06 — Fase 2: Searching & Sorting
Status: ⬜

- [ ] f2-01 Algoritma Sorting (+ viz bar chart insertion/merge/quick).
- [ ] f2-02 Custom Sort & Sorting sebagai Teknik.
- [ ] f2-03 Binary Search (+ viz).
- [ ] f2-04 Binary Search on Answer (+ viz predikat).

---

## Sesi 07 — Fase 3: Divide & Conquer & Backtracking
Status: ⬜

- [ ] `TreeView.tsx` generik (dipakai untuk pohon keputusan & binary tree).
- [ ] f3-01 Divide & Conquer.
- [ ] f3-02 Backtracking Dasar (+ viz pohon keputusan).
- [ ] f3-03 Backtracking Lanjut & Pruning (+ viz N-Queens).

---

## Sesi 08 — Fase 4: Tree
Status: ⬜

- [ ] f4-01 Binary Tree & Traversal (+ viz).
- [ ] f4-02 BST.
- [ ] f4-03 Heap / Priority Queue (+ viz tree + array).
- [ ] f4-04 Trie (+ viz).
- [ ] f4-05 Pola DFS pada Tree Umum.
- [ ] Toolkit: `MinHeap<T>` TS, `Trie` py/ts, `buildTree`/`TreeNode` helper format LeetCode py/ts.

---

## Sesi 09 — Fase 5A: Graph dasar
Status: ⬜

- [ ] `GraphView.tsx` (SVG, node/edge dengan koordinat preset, highlight, label bobot).
- [ ] f5-01 Representasi Graph, DFS & BFS (+ viz).
- [ ] f5-02 BFS Shortest Path, Grid & State Space (+ viz grid).
- [ ] f5-03 Topological Sort & DAG (+ viz Kahn).

---

## Sesi 10 — Fase 5B: Graph lanjut
Status: ⬜

- [ ] f5-04 Union-Find (+ viz).
- [ ] f5-05 Shortest Path Berbobot (+ viz Dijkstra).
- [ ] f5-06 Minimum Spanning Tree.
- [ ] f5-07 Graph Lanjut (bipartite, SCC, bridges, Euler).
- [ ] Toolkit: `DSU` py/ts (+ test acak vs brute force).

---

## Sesi 11 — Fase 6: Greedy
Status: ⬜

- [ ] f6-01 Greedy & Cara Membuktikannya.
- [ ] f6-02 Interval & Sweep Line (+ viz).
- [ ] f6-03 Greedy + Heap.

---

## Sesi 12 — Fase 7A: DP bagian 1
Status: ⬜

- [ ] `TableView.tsx` (tabel DP + panah dependensi + highlight sel).
- [ ] f7-01 Cara Berpikir DP (+ viz).
- [ ] f7-02 DP 1D.
- [ ] f7-03 DP Grid & 2D.
- [ ] f7-04 Knapsack (+ viz).
- [ ] f7-05 DP String & Sequence (+ viz LCS).

---

## Sesi 13 — Fase 7B: DP bagian 2
Status: ⬜

- [ ] f7-06 Interval DP.
- [ ] f7-07 Bitmask DP.
- [ ] f7-08 DP on Tree & Rerooting (+ viz).
- [ ] f7-09 Digit DP & Counting DP.
- [ ] f7-10 DP State Machine & Optimasi DP.

---

## Sesi 14 — Fase 8A: Advanced bagian 1
Status: ⬜

- [ ] f8-01 Bit Manipulation.
- [ ] f8-02 Number Theory & Kombinatorika.
- [ ] f8-03 Fenwick Tree (+ viz).
- [ ] f8-04 Segment Tree (+ viz).
- [ ] Toolkit: `Fenwick`, `SegTree`, `LazySegTree`, `SortedList`, `Combinatorics`, `modPow` TS (semua py/ts
      + test acak vs brute force).

---

## Sesi 15 — Fase 8B: Advanced bagian 2
Status: ⬜

- [ ] f8-05 Sparse Table, Sqrt Decomposition & Query Offline.
- [ ] f8-06 LCA & Binary Lifting (+ viz).
- [ ] f8-07 String Algorithms (+ viz prefix function).
- [ ] f8-08 Teknik Lanjut Lainnya.
- [ ] Toolkit: `SparseTable`, `BinaryLifting` py/ts.

---

## Sesi 16 — Fase 9 + halaman global
Status: ⬜

- [ ] f9-01 Framework Menghadapi Soal Baru.
- [ ] f9-02 Peta Pola.
- [ ] f9-03 Debugging, Stress Testing & Performa (+ snippet stress test).
- [ ] f9-04 Studi Kasus Soal Hard & Rencana Latihan 12 Minggu.
- [ ] `PatternFinder.tsx`: kumpulkan `signals` + `tags` semua lesson saat build, search + filter tag →
      link lesson.
- [ ] `cheatsheet.mdx`: tabel constraint, kompleksitas operasi DS (Python vs TS), indeks semua template.
- [ ] `RoadmapDashboard.tsx`: progress per fase & total, lesson berikutnya, export/import progress.
- [ ] Beranda final: tombol "Lanjutkan belajar" (lesson pertama yang belum selesai).
- [ ] Toolkit page dirapikan (daftar isi, semua struktur).

---

## Sesi 17 — Playground / Code Runner
Status: ⬜

- [ ] Worker Python: Pyodide lazy-load dari CDN, `sys.stdin` dari textarea, tangkap stdout/stderr.
- [ ] Worker TS: strip tipe (Sucrase), jalankan di Worker dengan helper input ala HackerRank
      (`readline()`/baca semua token) & tangkap `console.log`.
- [ ] Timeout (mis. 5 detik → terminate worker), pesan error yang ramah.
- [ ] Halaman `playground.mdx`: editor (textarea dengan font mono, atau CodeMirror jika ringan), pilihan
      bahasa, stdin, output, waktu eksekusi.
- [ ] Tombol "Coba di Playground" di `<CodeTabs>` (kirim kode via `sessionStorage`/query).
- [ ] Fallback bila CDN gagal (pesan + saran salin ke LeetCode/HackerRank).

---

## Sesi 18 — QA, polish, deploy final
Status: ⬜

- [ ] Review konsistensi seluruh lesson terhadap DoD per lesson (buat tabel audit di Session Log).
- [ ] Cek semua link internal (tidak ada 404), validasi problems, hilangkan soal premium/duplikat.
- [ ] Aksesibilitas: kontras, label tombol viz, navigasi keyboard.
- [ ] Mobile & dark mode di semua jenis halaman; Lighthouse ≥ 90 (performance, a11y, best practices, SEO).
- [ ] Search (Pagefind) bekerja untuk istilah Indonesia & Inggris.
- [ ] README final (screenshot opsional, cara kontribusi materi).
- [ ] Deploy ke GitHub Pages & verifikasi URL publik.

---

## Session Log

Isi setelah setiap sesi (terbaru di atas). Format:

```
### Sesi NN — YYYY-MM-DD
- Dikerjakan: ...
- Keputusan: ...
- Belum beres / known issues: ...
- Handoff untuk sesi berikutnya: ...
```

### Sesi 00 — 2026-12-03
- Dikerjakan: analisis kebutuhan, `PLAN.md` (stack, arsitektur, kurikulum 59 lesson), `CHECKLIST.md`,
  `CLAUDE.md`, `docs/LESSON_TEMPLATE.mdx`, `docs/CONTENT_GUIDE.md`.
- Keputusan: Astro + Starlight + React islands; snippet sebagai file teruji (pytest + vitest); deploy
  GitHub Pages; konten bahasa Indonesia; Python & TS berdampingan (tab tersinkron).
- Handoff: mulai Sesi 01. Repo masih kosong.
