# PLAN — DSA Dojo

> Website belajar DSA berbahasa Indonesia, kode Python + TypeScript, dari nol sampai sanggup
> menyelesaikan soal **Hard** HackerRank/LeetCode.
> Dokumen ini adalah sumber kebenaran untuk semua sesi agent. Urutan eksekusi ada di `CHECKLIST.md`.

---

## 1. Tujuan

**Target pembelajar:** sudah bisa dasar pemrograman (variabel, loop, function, list/dict) di Python
atau TypeScript, tapi belum paham DSA secara sistematis.

**Definisi sukses:** setelah menyelesaikan seluruh kurikulum + latihannya, pembelajar mampu:

1. Membaca constraint dan langsung menentukan target kompleksitas.
2. Mengenali pola dari "sinyal" di soal dan memetakannya ke teknik.
3. Menulis template inti (BFS, DSU, Dijkstra, segment tree, DP, dll.) tanpa melihat catatan.
4. Menggabungkan 2–3 teknik untuk menyelesaikan soal Hard.
5. Menghindari jebakan bahasa (Python: recursion limit, I/O lambat; TS: tidak ada heap/deque,
   presisi angka > 2^53, `sort()` default leksikografis).

## 2. Prinsip desain konten

1. **Pola dulu, bukan hafalan soal.** Setiap lesson menjawab: *kapan* teknik ini dipakai (sinyal) dan
   *kenapa* ia bekerja (invariant), bukan hanya *bagaimana*.
2. **Brute force → optimal.** Setiap contoh soal dibedah dari solusi naif ke optimal, dengan alasan
   eksplisit di mana bottleneck-nya.
3. **Visual + interaktif.** Konsep yang abstrak (window, stack, heap, BFS, tabel DP) punya visualizer
   step-by-step yang inputnya bisa diubah.
4. **Kode teruji.** Semua template ada di file nyata dan di-test di CI. Tidak ada kode di website yang
   belum pernah dijalankan.
5. **Dua bahasa, satu konsep.** Python & TypeScript tampil sebagai tab yang tersinkron di seluruh situs.
6. **Latihan bertingkat.** Easy → Medium → Hard, dengan checklist progress.

## 3. Tech stack

| Bagian | Pilihan | Alasan |
|---|---|---|
| Framework | **Astro + Starlight** (versi stabil terbaru) | Situs konten: sidebar, search (Pagefind), dark mode, mobile, MDX sudah jadi |
| Interaktif | **React** islands (`@astrojs/react`), `client:visible` | Visualizer, progress, pattern finder, code runner |
| Bahasa | TypeScript strict | — |
| Code highlight | Expressive Code (bawaan Starlight) | Tombol copy, tema terang/gelap |
| Test TS | **Vitest** | Test snippet TS + algoritma visualizer |
| Test Python | **pytest** (`--import-mode=importlib`) | Test snippet Python |
| Lint/format | Prettier (+ prettier-plugin-astro), **ruff** | — |
| Package manager | npm | Paling sederhana |
| Runtime | Node 22 LTS, Python 3.11+ | — |
| CI | GitHub Actions: check, lint, test, build | — |
| Deploy | **Hugging Face Docker Space `PetaniHandal/ocr-services`** (sudah ada, isinya ditimpa), CPU Basic 2 vCPU / 16 GB, URL `https://petanihandal-ocr-services.hf.space`. Build di GitHub Actions → upload `dist/` + Dockerfile kecil. Detail: `docs/DEPLOY_HF.md` | Situs 100% statis, Space Docker yang sudah ada dipakai ulang |
| Desain | Dirancang dulu sebagai **artifact** (Sesi 02) dengan skill desain, lalu diterapkan ke Starlight. Detail: `docs/DESIGN.md` | Tampilan khas, bukan template generik |
| Code runner (Sesi 17) | Pyodide (Python, Web Worker, CDN), Sucrase untuk strip tipe TS lalu jalankan di Worker | Lazy-load, tidak membebani halaman lain |

> Kalau API Starlight/Astro berubah dari yang tertulis di sini, ikuti dokumentasi resmi versi
> terbaru dan catat di §12.

## 4. Struktur folder

```
/
├─ CLAUDE.md  PLAN.md  CHECKLIST.md  README.md
├─ Dockerfile                  # image HF Docker Space (build → serve di port 7860, uid 1000)
├─ deploy/hf/README.md         # README + YAML frontmatter Space (sdk: docker | static)
├─ docs/
│  ├─ LESSON_TEMPLATE.mdx      # template anatomi lesson
│  ├─ CONTENT_GUIDE.md         # gaya tulisan & aturan akurasi
│  ├─ DESIGN.md                # brief desain, aturan anti-"AI slop", hasil Sesi 02
│  ├─ DEPLOY_HF.md             # fakta & langkah deploy Hugging Face
│  └─ log/                     # satu file log per sesi (SNN.md) → tidak bentrok saat paralel
├─ astro.config.mjs
├─ package.json  tsconfig.json  vitest.config.ts
├─ pyproject.toml              # konfigurasi pytest + ruff
├─ requirements-dev.txt        # pytest, ruff
├─ scripts/
│  ├─ new-lesson.mjs           # scaffold lesson + folder snippet
│  └─ check-problems.mjs       # validasi frontmatter problems (URL format, duplikat)
├─ snippets/                   # SEMUA kode template (sumber tunggal)
│  ├─ conftest.py              # helper load_snippet() untuk pytest
│  ├─ f1/two_pointers/
│  │  ├─ pair_sum_sorted.py
│  │  ├─ test_pair_sum_sorted.py
│  │  ├─ pair_sum_sorted.ts
│  │  └─ pair_sum_sorted.test.ts
│  └─ toolkit/<nama>/          # Heap, Deque, DSU, ... (py + ts + test + meta.json) → halaman Toolkit dibuat otomatis
├─ src/
│  ├─ content.config.ts        # extend docsSchema (lihat §5.2)
│  ├─ content/docs/
│  │  ├─ index.mdx             # beranda
│  │  ├─ mulai-di-sini.mdx
│  │  ├─ roadmap.mdx           # dashboard progress
│  │  ├─ cheatsheet.mdx
│  │  ├─ toolkit.mdx
│  │  ├─ pattern-finder.mdx
│  │  ├─ playground.mdx        # code runner (Sesi 17)
│  │  ├─ fase-0-fondasi/...
│  │  ├─ fase-1-linear/...
│  │  └─ ... (sampai fase-9-strategi)
│  ├─ components/
│  │  ├─ Snippet.astro          # render snippet py/ts dari folder snippets/
│  │  ├─ CodeTabs.astro         # <Tabs syncKey="lang"> Python | TypeScript
│  │  ├─ ComplexityTable.astro
│  │  ├─ Signals.astro          # kotak "Sinyal di soal"
│  │  ├─ Pitfalls.astro         # kotak "Jebakan"
│  │  ├─ ProblemList.tsx        # daftar latihan + checkbox progress
│  │  ├─ LessonDone.tsx         # tombol "Tandai selesai"
│  │  ├─ RoadmapDashboard.tsx
│  │  ├─ PatternFinder.tsx
│  │  └─ viz/                   # komponen visualizer (React)
│  │     ├─ Player.tsx          # play/pause/next/prev/speed/keyboard
│  │     ├─ ArrayView.tsx  StackView.tsx  GraphView.tsx  TreeView.tsx  GridView.tsx  TableView.tsx
│  │     └─ <Topic>Viz.tsx      # mis. TwoPointersViz.tsx
│  ├─ viz/algos/                # generator frame (fungsi murni) + *.test.ts
│  ├─ lib/progress.ts           # localStorage store
│  └─ styles/                   # tokens.css (hasil Sesi 02) + overrides Starlight
└─ .github/workflows/ci.yml, deploy-hf.yml
```

## 5. Konvensi konten

### 5.1 Penamaan

- ID lesson: `f<fase>-<nomor dua digit>`, mis. `f1-04`.
- File lesson: `src/content/docs/fase-1-linear/04-sliding-window.mdx`.
- Folder snippet: `snippets/f1/sliding_window/` (snake_case, aman untuk import Python).
- Nama file snippet: `snake_case` yang mendeskripsikan template, mis. `longest_window_at_most_k.py`.

### 5.2 Frontmatter lesson (extend `docsSchema` Starlight)

```yaml
---
title: Sliding Window
description: Teknik jendela geser untuk subarray/substring kontigu.
sidebar: { order: 4 }
lesson:
  id: f1-04
  phase: 1
  level: dasar        # dasar | menengah | lanjut
  minutes: 60         # estimasi waktu belajar (tanpa latihan)
  prereq: [f1-01, f1-02]
  tags: [array, string, sliding-window]
signals:              # dipakai Pattern Finder & Cheatsheet
  - "subarray/substring KONTIGU terpanjang/terpendek dengan syarat"
  - "jumlah subarray dengan TEPAT K sesuatu → atMost(K) - atMost(K-1)"
problems:
  - title: Longest Substring Without Repeating Characters
    platform: leetcode          # leetcode | hackerrank
    url: https://leetcode.com/problems/longest-substring-without-repeating-characters/
    difficulty: medium          # easy | medium | hard
    note: "window variabel + set"   # opsional, petunjuk singkat tanpa spoiler penuh
    verified: true              # false kalau URL belum bisa dicek
---
```

### 5.3 Anatomi lesson (8 bagian, urutan tetap)

1. **Intuisi** — masalah apa yang diselesaikan, analogi sehari-hari, gambaran besar.
2. **Visualisasi** — komponen viz interaktif + penjelasan apa yang harus diperhatikan.
3. **Sinyal di soal** — `<Signals>` ciri-ciri soal yang mengarah ke teknik ini (dan yang *bukan*).
4. **Template** — `<CodeTabs>` Python | TS dari snippet + penjelasan baris kunci + invariant.
5. **Kompleksitas** — `<ComplexityTable>` waktu & memori + alasan singkat.
6. **Jebakan** — `<Pitfalls>` kesalahan umum, termasuk jebakan khusus Python dan TS.
7. **Contoh dibedah** — 1 soal (biasanya Medium): brute force → bottleneck → optimal, kode lengkap.
8. **Latihan** — `<ProblemList>` dari frontmatter, Easy → Medium → Hard. Minimal 4 soal, minimal 1 Hard
   untuk lesson level menengah/lanjut. Tutup dengan `<LessonDone>`.

### 5.4 Progress (localStorage)

- Key: `dsa-dojo:v1` → `{ lessons: { [id]: isoDate }, problems: { [url]: isoDate }, notes?: {...} }`.
- `src/lib/progress.ts`: `get`, `toggleLesson`, `toggleProblem`, `subscribe` (event agar komponen sinkron
  antar island), `exportJSON`, `importJSON`.
- Halaman Roadmap punya tombol **Export / Import progress** (karena localStorage per-browser).

## 6. Arsitektur visualizer

```ts
// src/viz/algos/twoPointers.ts
export type Frame = {
  array: number[];
  pointers: Record<string, number>;   // { L: 0, R: 5 }
  highlight?: number[];
  message: string;                    // penjelasan langkah dalam bahasa Indonesia
  vars?: Record<string, unknown>;     // panel variabel (sum, best, dll.)
};
export function twoPointersFrames(arr: number[], target: number): Frame[] { ... }
```

- Algoritma = fungsi murni → mudah di-test (`twoPointers.test.ts` cek hasil akhir & jumlah frame wajar).
- `Player.tsx` generic: menerima `frames` + `render(frame)`, kontrol ⏮ ◀ ▶/⏸ ▶ ⏭, slider kecepatan,
  slider posisi, keyboard (←/→/spasi), dan panel `message` + `vars`.
- Setiap viz punya form input kecil (mis. array & target) dengan validasi dan batas ukuran (≤ 20 elemen)
  agar tetap terbaca.
- View primitif yang dipakai ulang: `ArrayView`, `StackView`, `GridView`, `TableView` (DP), `TreeView`,
  `GraphView` (SVG, layout manual dari koordinat yang ditentukan di preset).
- Aksesibel: tombol punya label, warna bukan satu-satunya penanda (pakai label pointer/teks).
- Bahasa visual, susunan Player, status elemen, dan field frame tambahan (`line`, status per elemen,
  `question` untuk mode "Tebak dulu") mengikuti `docs/DESIGN.md §6.6`.

## 7. Halaman global

| Halaman | Isi | Sesi (lihat CHECKLIST) |
|---|---|---|
| Beranda | **Papan latihan** (heatmap fase × lesson) + "Lanjutkan F1·04" / "Mulai F0·01" + "Ulas lagi" (DESIGN §6.5) | 01, 15 |
| Mulai di sini | Cara belajar: urutan, aturan 30–45 menit buntu → lihat hint, spaced repetition, cara pakai situs | 05 |
| Roadmap | **Papan latihan penuh**: tiap fase satu baris, tiap lesson satu kotak bernomor berisi `latihan dicentang/total`, makin pekat saat latihan dicentang, ✓ saat selesai + export/import progress | 15 |
| Cheatsheet | Tabel constraint→kompleksitas, kompleksitas operasi DS Python vs TS, ringkasan semua template | 15 |
| Toolkit | Struktur data siap salin Python & TS (lihat §9), daftar dibuat otomatis dari `snippets/toolkit/*/meta.json` | 03 (halaman), item per lane |
| Pattern Finder | Filter/search "sinyal" dari semua lesson → teknik + link lesson | 15 |
| Playground | Code runner Python/TS dengan stdin ala HackerRank | 17 (v1.1) |

---

## 8. Kurikulum lengkap (59 lesson)

Format tiap lesson: **Materi** · **Viz** · **Snippet** · **Latihan** (LC = LeetCode, HR = HackerRank;
E/M/H = Easy/Medium/Hard). Daftar latihan adalah *kandidat*: agent wajib cek kebenarannya dan boleh
mengganti dengan soal setara.

### Fase 0 — Fondasi (`fase-0-fondasi`)

**f0-01 Big-O & Membaca Constraint**
- Materi: notasi O/Θ/Ω, best/avg/worst, amortized (dynamic array), kompleksitas memori. **Tabel
  constraint → target**: n ≤ 10 → O(n!), ≤ 20 → O(2ⁿ·n), ≤ 100 → O(n³)…O(n⁴), ≤ 500 → O(n³), ≤ 5·10³ → O(n²),
  ≤ 10⁵–10⁶ → O(n log n)/O(n), ≥ 10⁹ → O(log n)/O(1)/rumus. Estimasi operasi/detik Python (~10⁷ operasi
  sederhana) vs JS/TS (~10⁸).
- Viz: grafik pertumbuhan fungsi (1, log n, n, n log n, n², 2ⁿ) dengan slider n + kalkulator "estimasi waktu".
- Snippet: contoh loop O(n), O(n²), O(log n).
- Latihan: kuis kecil (pilih kompleksitas) di halaman, tanpa link eksternal wajib.

**f0-02 Python untuk Competitive Programming**
- Materi: kompleksitas operasi list/dict/set/str; `collections` (deque, Counter, defaultdict), `heapq`,
  `bisect`, `itertools`, `functools.cache`; sort dengan `key`; string immutable (pakai `''.join`);
  `sys.setrecursionlimit` + trik `threading.stack_size`; fast I/O (`sys.stdin.readline`,
  `sys.stdin.buffer.read().split()`); `math.inf`, `math.gcd`, `pow(a, b, m)`; integer tanpa overflow.
- Snippet: `fast_io_template.py`, `recursion_limit_template.py`.
- Latihan: HR "Solve Me First", HR "Simple Array Sum", HR "A Very Big Sum".

**f0-03 TypeScript untuk Competitive Programming**
- Materi: Array, Map/Set (urutan insert), **`sort()` default leksikografis** (wajib comparator),
  `Number.MAX_SAFE_INTEGER`, kapan pakai `BigInt`, perkalian modulo yang aman (`mulmod` via BigInt atau
  pemecahan 16-bit), `Array.shift()` O(n) → pakai Deque toolkit, tidak ada heap bawaan, membangun string
  pakai array + `join`, batas rekursi (~10⁴) → ubah ke iteratif, `Int32Array`/`Float64Array` untuk performa.
- Snippet: `stdin_template.ts` (HackerRank), `mulmod.ts`, `sort_numbers.ts`.
- Latihan: HR "Simple Array Sum", HR "Compare the Triplets", HR "Mini-Max Sum" (perhatikan overflow).

**f0-04 Input/Output: HackerRank vs LeetCode**
- Materi: LeetCode = isi function/class; HackerRank = sering baca stdin penuh. Pola input: banyak test
  case, grid, query; output digabung sekali (`'\n'.join`). Mengubah input contoh LeetCode (array, linked
  list, tree `[1,null,2]`) menjadi struktur untuk debugging lokal.
- Snippet: `read_all_tokens.py/.ts`, `read_grid.py/.ts`, `read_queries.py/.ts`, `parse_leetcode_tree.py/.ts`.
- Latihan: HR "Diagonal Difference", HR "Staircase", HR "Time Conversion".

**f0-05 Rekursi & Call Stack**
- Materi: base case, recursive case, call stack, pohon rekursi, kompleksitas dari pohon rekursi,
  rekursi → iteratif dengan stack eksplisit, pengantar memoization.
- Viz: animasi call stack (factorial) + pohon rekursi fibonacci (dengan/ tanpa memo).
- Snippet: `factorial`, `fib_memo`, `dfs_iterative` (pola stack eksplisit).
- Latihan: LC 509 Fibonacci Number (E), LC 206 Reverse Linked List (E, versi rekursif), HR "Recursive Digit
  Sum" (M), LC 50 Pow(x, n) (M).

**f0-06 Matematika Dasar untuk Coding**
- Materi: modulo & sifatnya, `10**9+7`, floor/ceil division (Python `//` pada negatif vs TS
  `Math.floor`/`Math.trunc`), log₂ (kenapa binary search log n), deret aritmetika/geometri, gcd/lcm
  (Euclid), parity, overflow di TS.
- Snippet: `ceil_div`, `gcd_lcm`, `mod_ops`.
- Latihan: LC 1979 Find GCD of Array (E), LC 9 Palindrome Number (E), HR "Kangaroo" (E), HR "Between Two Sets" (E).

### Fase 1 — Struktur Linear (`fase-1-linear`)

**f1-01 Array, String & Matrix**
- Materi: dynamic array, operasi & kompleksitas, in-place, swap, reverse, rotasi (trik 3x reverse),
  traversal matrix (baris/kolom/diagonal/spiral), string sebagai array karakter, frekuensi 26 huruf.
- Viz: rotasi array dengan 3x reverse; spiral traversal pada grid.
- Snippet: `rotate_array`, `spiral_order`, `transpose_rotate_matrix`.
- Latihan: LC 26 Remove Duplicates from Sorted Array (E), LC 189 Rotate Array (M), LC 48 Rotate Image (M),
  LC 54 Spiral Matrix (M), LC 238 Product of Array Except Self (M), HR "2D Array - DS" (E),
  HR "Arrays: Left Rotation" (E).

**f1-02 Hashing (Hash Map & Hash Set)**
- Materi: cara kerja hash table (konsep), O(1) rata-rata, counting, grouping by key (tuple/sorted string),
  "complement lookup" (Two Sum), set untuk membership, hashing tuple di Python vs string key di TS.
- Viz: Two Sum dengan hash map (array + tabel map berkembang).
- Snippet: `two_sum`, `group_by_key`, `frequency_count`.
- Latihan: LC 1 Two Sum (E), LC 242 Valid Anagram (E), LC 49 Group Anagrams (M), LC 128 Longest
  Consecutive Sequence (M), HR "Hash Tables: Ransom Note" (E), HR "Sherlock and Anagrams" (M),
  HR "Count Triplets" (M), HR "Frequency Queries" (M).

**f1-03 Two Pointers** ⭐ *lesson acuan (gold standard), dibuat di Sesi 04*
- Materi: pointer berlawanan arah (array terurut), searah (slow/fast, partisi), merge dua array terurut,
  invariant "semua pasangan di luar [L,R] sudah dieliminasi", reduksi 3Sum → sort + two pointers.
- Viz: L/R bergerak pada array terurut mencari target.
- Snippet: `pair_sum_sorted`, `remove_in_place`, `three_sum`, `dutch_flag`.
- Latihan: LC 167 Two Sum II (M), LC 125 Valid Palindrome (E), LC 15 3Sum (M), LC 11 Container With Most
  Water (M), LC 75 Sort Colors (M), LC 42 Trapping Rain Water (H).

**f1-04 Sliding Window**
- Materi: window tetap vs variabel, template expand-shrink, invariant window valid, trik
  **exactly K = atMost(K) − atMost(K−1)**, kapan sliding window *tidak* berlaku (angka negatif → prefix sum).
- Viz: window bergerak di string + map frekuensi.
- Snippet: `fixed_window_max_sum`, `longest_window_at_most_k`, `min_window_cover`, `count_exactly_k`.
- Latihan: LC 643 Maximum Average Subarray I (E), LC 3 Longest Substring Without Repeating Characters (M),
  LC 424 Longest Repeating Character Replacement (M), LC 438 Find All Anagrams in a String (M),
  LC 76 Minimum Window Substring (H), LC 992 Subarrays with K Different Integers (H),
  HR "Bear and Steady Gene" (M).

**f1-05 Prefix Sum & Difference Array**
- Materi: prefix 1D, prefix 2D (inklusi-eksklusi), prefix + hash map (jumlah subarray = K, modulo K),
  prefix XOR, difference array untuk range update O(1), 2D difference.
- Viz: membangun prefix array; range update dengan difference array.
- Snippet: `prefix_sum_1d`, `prefix_sum_2d`, `subarray_sum_equals_k`, `difference_array`.
- Latihan: LC 303 Range Sum Query - Immutable (E), LC 304 Range Sum Query 2D (M), LC 560 Subarray Sum Equals K
  (M), LC 974 Subarray Sums Divisible by K (M), LC 1109 Corporate Flight Bookings (M), HR "Array
  Manipulation" (H), HR "Sherlock and Array" (E).

**f1-06 Stack**
- Materi: LIFO, validasi kurung, evaluasi ekspresi (RPN, calculator), stack untuk undo, stack sebagai
  pengganti rekursi, min-stack.
- Viz: push/pop saat memvalidasi kurung.
- Snippet: `valid_parentheses`, `min_stack`, `eval_rpn`, `basic_calculator`.
- Latihan: LC 20 Valid Parentheses (E), LC 155 Min Stack (M), LC 150 Evaluate Reverse Polish Notation (M),
  LC 394 Decode String (M), LC 224 Basic Calculator (H), HR "Balanced Brackets" (M), HR "Simple Text
  Editor" (M), HR "Maximum Element" (E), HR "Equal Stacks" (E), HR "Game of Two Stacks" (M).

**f1-07 Monotonic Stack**
- Materi: next/previous greater/smaller element, kenapa O(n) (tiap elemen push/pop sekali),
  largest rectangle in histogram, **teknik kontribusi** (setiap elemen jadi minimum di berapa subarray),
  penanganan duplikat (strict vs non-strict).
- Viz: stack monoton saat memproses next greater element.
- Snippet: `next_greater`, `prev_smaller`, `largest_rectangle`, `sum_subarray_mins`.
- Latihan: LC 496 Next Greater Element I (E), LC 739 Daily Temperatures (M), LC 907 Sum of Subarray
  Minimums (M), LC 84 Largest Rectangle in Histogram (H), LC 85 Maximal Rectangle (H), HR "Largest
  Rectangle" (M), HR "Poisonous Plants" (H), HR "Min Max Riddle" (M), HR "AND xor OR" (H).

**f1-08 Queue, Deque & Monotonic Deque**
- Materi: FIFO, queue dari dua stack (amortized), deque, **sliding window maximum** dengan monotonic
  deque, deque untuk optimasi DP (preview f7-10). TS: wajib pakai Deque toolkit (bukan `shift()`).
- Viz: monotonic deque pada sliding window maximum.
- Snippet: `queue_two_stacks`, `sliding_window_max`, `shortest_subarray_sum_at_least_k`.
- Toolkit: `Deque` TS (ring buffer).
- Latihan: LC 232 Implement Queue using Stacks (E), LC 239 Sliding Window Maximum (H), LC 1696 Jump Game VI
  (M), LC 862 Shortest Subarray with Sum at Least K (H), HR "Queues: A Tale of Two Stacks" (M), HR "Truck
  Tour" (M), HR "Queries with Fixed Length" (H).

**f1-09 Linked List**
- Materi: node & pointer, singly/doubly, dummy node, fast/slow pointer (middle, cycle — Floyd), reverse
  (iteratif & rekursif), merge, LRU cache (hash map + doubly linked list).
- Viz: reverse linked list langkah demi langkah (prev/curr/next).
- Snippet: `reverse_list`, `merge_two_lists`, `detect_cycle_start`, `lru_cache`.
- Latihan: LC 206 Reverse Linked List (E), LC 21 Merge Two Sorted Lists (E), LC 141 Linked List Cycle (E),
  LC 142 Linked List Cycle II (M), LC 19 Remove Nth Node From End of List (M), LC 143 Reorder List (M),
  LC 146 LRU Cache (M), LC 25 Reverse Nodes in k-Group (H), HR "Find Merge Point of Two Lists" (E),
  HR "Inserting a Node Into a Sorted Doubly Linked List" (E).

### Fase 2 — Searching & Sorting (`fase-2-search-sort`)

**f2-01 Algoritma Sorting**
- Materi: bubble/selection/insertion (konsep & kenapa O(n²)), merge sort, quick sort (pivot acak),
  counting sort, stabilitas, sort bawaan (Timsort / V8), **menghitung inversi dengan merge sort**.
- Viz: bar chart untuk insertion, merge, quick sort.
- Snippet: `merge_sort`, `quick_sort`, `counting_sort`, `count_inversions`.
- Latihan: LC 912 Sort an Array (M), LC 148 Sort List (M), LC 315 Count of Smaller Numbers After Self (H),
  LC 493 Reverse Pairs (H), HR "Merge Sort: Counting Inversions" (H), HR "Fraudulent Activity
  Notifications" (M).

**f2-02 Custom Sort & Sorting sebagai Teknik**
- Materi: comparator & key, sort multi-kriteria (tuple), `functools.cmp_to_key`, sort + greedy, sort +
  two pointers, coordinate compression.
- Snippet: `largest_number_comparator`, `sort_multi_key`, `coordinate_compress`.
- Latihan: LC 1636 Sort Array by Increasing Frequency (E), LC 179 Largest Number (M), LC 451 Sort Characters
  By Frequency (M), HR "Sorting: Comparator" (M), HR "Big Sorting" (E), HR "Minimum Loss" (M).

**f2-03 Binary Search**
- Materi: invariant & template tunggal (`lo`, `hi` half-open, "cari indeks pertama yang predikat True"),
  lower_bound/upper_bound (`bisect`), rotated sorted array, binary search di matrix, binary search pada
  prefix terurut (subarray sum mod).
- Viz: lo/mid/hi menyempit.
- Snippet: `lower_bound`, `upper_bound`, `search_rotated`, `first_true`.
- Latihan: LC 704 Binary Search (E), LC 35 Search Insert Position (E), LC 34 Find First and Last Position (M),
  LC 33 Search in Rotated Sorted Array (M), LC 153 Find Minimum in Rotated Sorted Array (M),
  LC 74 Search a 2D Matrix (M), HR "Climbing the Leaderboard" (M), HR "Pairs" (M),
  HR "Maximum Subarray Sum" (H).

**f2-04 Binary Search on Answer**
- Materi: ruang jawaban monoton, fungsi `feasible(x)`, pola "minimalkan nilai maksimum", batas lo/hi yang
  benar, binary search pada bilangan real (iterasi tetap).
- Viz: predikat feasible F F F T T T + pengecekan kandidat.
- Snippet: `min_max_split`, `koko_eating`, `real_binary_search`.
- Latihan: LC 875 Koko Eating Bananas (M), LC 1011 Capacity To Ship Packages Within D Days (M),
  LC 1482 Minimum Number of Days to Make m Bouquets (M), LC 410 Split Array Largest Sum (H),
  LC 4 Median of Two Sorted Arrays (H), HR "Minimum Time Required" (M), HR "Making Candies" (H).

### Fase 3 — Rekursi Lanjut & Backtracking (`fase-3-backtracking`)

**f3-01 Divide & Conquer**
- Materi: pola bagi-taklukkan-gabung, master theorem versi praktis, fast exponentiation, maximum subarray
  versi D&C (perbandingan dengan Kadane), closest pair (konsep).
- Snippet: `fast_pow`, `max_subarray_dc`.
- Latihan: LC 50 Pow(x, n) (M), LC 241 Different Ways to Add Parentheses (M), LC 169 Majority Element (E),
  HR "The Power Sum" (M).

**f3-02 Backtracking Dasar**
- Materi: template choose → explore → unchoose, pohon keputusan, subsets, permutasi, kombinasi,
  menangani duplikat (sort + skip), kompleksitas eksponensial & kapan diterima (n ≤ 20).
- Viz: pohon keputusan subsets/permutasi yang dibangun bertahap.
- Snippet: `subsets`, `permutations`, `combinations`, `combination_sum`.
- Latihan: LC 78 Subsets (M), LC 90 Subsets II (M), LC 46 Permutations (M), LC 47 Permutations II (M),
  LC 39 Combination Sum (M), LC 40 Combination Sum II (M), LC 17 Letter Combinations of a Phone Number (M),
  LC 131 Palindrome Partitioning (M).

**f3-03 Backtracking Lanjut & Pruning**
- Materi: pruning (batas, sorting agar prune lebih awal), state dengan bitmask/set, N-Queens, Sudoku,
  word search di grid, kombinasi backtracking + trie.
- Viz: N-Queens pada papan 4–8.
- Snippet: `n_queens`, `sudoku_solver`, `word_search`.
- Latihan: LC 79 Word Search (M), LC 51 N-Queens (H), LC 37 Sudoku Solver (H), LC 212 Word Search II (H),
  HR "Crossword Puzzle" (M), HR "Password Cracker" (M).

### Fase 4 — Tree (`fase-4-tree`)

**f4-01 Binary Tree & Traversal**
- Materi: terminologi, pre/in/post-order (rekursif & iteratif), level-order (BFS), height, diameter,
  pola "DFS mengembalikan nilai" (return tuple), LCA di binary tree, serialize/deserialize.
- Viz: traversal pre/in/post/level dengan urutan kunjungan.
- Snippet: `traversals`, `level_order`, `diameter`, `lca_binary_tree`, `serialize_tree`; helper
  `build_tree_from_list` di toolkit.
- Latihan: LC 94 Binary Tree Inorder Traversal (E), LC 104 Maximum Depth (E), LC 226 Invert Binary Tree (E),
  LC 102 Level Order Traversal (M), LC 543 Diameter of Binary Tree (E), LC 236 LCA of a Binary Tree (M),
  LC 124 Binary Tree Maximum Path Sum (H), LC 297 Serialize and Deserialize Binary Tree (H),
  HR "Tree: Height of a Binary Tree" (E), HR "Swap Nodes [Algo]" (M).

**f4-02 Binary Search Tree**
- Materi: properti BST, search/insert/delete, inorder = terurut, validasi (batas min/max), kth smallest,
  BST seimbang (konsep), **ordered set di Python/TS** (tidak ada bawaan → alternatif: `bisect` pada list
  untuk n kecil, BIT di f8-03, SortedList di toolkit).
- Snippet: `bst_ops`, `validate_bst`, `kth_smallest`.
- Latihan: LC 700 Search in a BST (E), LC 98 Validate BST (M), LC 230 Kth Smallest Element in a BST (M),
  LC 450 Delete Node in a BST (M), LC 108 Convert Sorted Array to BST (E), HR "Is This a Binary Search
  Tree?" (M), HR "Binary Search Tree : Lowest Common Ancestor" (E).

**f4-03 Heap / Priority Queue**
- Materi: binary heap di array, sift up/down, heapify O(n), `heapq` (min-heap, trik negasi untuk max-heap,
  tuple untuk prioritas), top-k, k-way merge, two heaps (median), lazy deletion.
- Viz: heap sebagai pohon + array berdampingan saat push/pop.
- Snippet: `kth_largest`, `top_k_frequent`, `merge_k_sorted`, `running_median`.
- Toolkit: `MinHeap<T>` TS dengan comparator.
- Latihan: LC 215 Kth Largest Element in an Array (M), LC 347 Top K Frequent Elements (M), LC 621 Task
  Scheduler (M), LC 23 Merge k Sorted Lists (H), LC 295 Find Median from Data Stream (H), LC 502 IPO (H),
  HR "QHEAP1" (E), HR "Jesse and Cookies" (E), HR "Find the Running Median" (H), HR "Minimum Average
  Waiting Time" (H).

**f4-04 Trie**
- Materi: struktur node (dict/array 26), insert/search/startsWith, hitung prefix, wildcard search,
  **binary trie** untuk maximum XOR.
- Viz: trie tumbuh saat kata dimasukkan.
- Snippet: `trie`, `wildcard_trie`, `max_xor_trie`.
- Latihan: LC 208 Implement Trie (M), LC 211 Design Add and Search Words (M), LC 421 Maximum XOR of Two
  Numbers in an Array (M), LC 212 Word Search II (H), HR "Contacts" (M), HR "No Prefix Set" (H).

**f4-05 Pola DFS pada Tree Umum (N-ary)**
- Materi: tree dari edge list (adjacency), DFS iteratif untuk n besar (hindari recursion limit), subtree
  size, parent array, Euler tour (tin/tout) untuk mengubah subtree menjadi range, memotong edge.
- Snippet: `tree_from_edges`, `subtree_sizes_iterative`, `euler_tour`.
- Latihan: LC 337 House Robber III (M), LC 979 Distribute Coins in Binary Tree (M), LC 1443 Minimum Time to
  Collect All Apples in a Tree (M), HR "Even Tree" (M), HR "Cut the Tree" (M).

### Fase 5 — Graph (`fase-5-graph`)

**f5-01 Representasi Graph, DFS & BFS**
- Materi: adjacency list/matrix/edge list, directed/undirected, DFS rekursif & iteratif, BFS, connected
  components, grid sebagai graph (4/8 arah).
- Viz: `GraphView` — BFS vs DFS pada graph yang sama (urutan kunjungan + queue/stack).
- Snippet: `build_graph`, `dfs_iterative`, `bfs`, `count_components`, `grid_neighbors`.
- Latihan: LC 200 Number of Islands (M), LC 133 Clone Graph (M), LC 547 Number of Provinces (M),
  LC 841 Keys and Rooms (M), HR "Connected Cells in a Grid" (M), HR "Roads and Libraries" (M),
  HR "Journey to the Moon" (M).

**f5-02 BFS Shortest Path, Grid & State Space**
- Materi: BFS = shortest path tak berbobot, multi-source BFS, BFS dengan state (node, kunci/mask/sisa K),
  **0-1 BFS** dengan deque, rekonstruksi path.
- Viz: `GridView` — gelombang BFS multi-source.
- Snippet: `bfs_shortest_path`, `multi_source_bfs`, `bfs_with_state`, `zero_one_bfs`.
- Latihan: LC 994 Rotting Oranges (M), LC 542 01 Matrix (M), LC 127 Word Ladder (H), LC 1293 Shortest Path
  in a Grid with Obstacles Elimination (H), LC 864 Shortest Path to Get All Keys (H), LC 1368 Minimum Cost
  to Make at Least One Valid Path in a Grid (H), HR "BFS: Shortest Reach in a Graph" (H), HR "Castle on the
  Grid" (M), HR "Snakes and Ladders: The Quickest Way Up" (M).

**f5-03 Topological Sort & DAG**
- Materi: Kahn (indegree), DFS post-order, deteksi siklus (directed: warna 3; undirected: parent),
  DP di DAG (longest path), urutan leksikografis terkecil (Kahn + heap).
- Viz: Kahn — indegree berkurang dan queue.
- Snippet: `topo_kahn`, `topo_dfs`, `has_cycle_directed`, `longest_path_dag`.
- Latihan: LC 207 Course Schedule (M), LC 210 Course Schedule II (M), LC 802 Find Eventual Safe States (M),
  LC 329 Longest Increasing Path in a Matrix (H), LC 2050 Parallel Courses III (H).

**f5-04 Union-Find (Disjoint Set Union)**
- Materi: find dengan path compression, union by size/rank, kompleksitas α(n), menghitung komponen,
  ukuran komponen, deteksi siklus, **query offline** (urutkan edge/query), DSU dengan rollback (konsep).
- Viz: hutan DSU + kompresi path.
- Snippet: `dsu`, `redundant_connection`, `offline_queries_dsu`.
- Toolkit: `DSU` Python & TS.
- Latihan: LC 684 Redundant Connection (M), LC 721 Accounts Merge (M), LC 990 Satisfiability of Equality
  Equations (M), LC 1579 Remove Max Number of Edges to Keep Graph Fully Traversable (H), HR "Merging
  Communities" (H), HR "Components in a graph" (M), HR "Super Maximum Cost Queries" (H).

**f5-05 Shortest Path Berbobot**
- Materi: Dijkstra (heap, lazy deletion, kenapa gagal dengan bobot negatif), Bellman-Ford (negatif,
  maksimal K edge, deteksi siklus negatif), Floyd-Warshall (all-pairs, n ≤ 400), Dijkstra dengan state.
- Viz: Dijkstra — jarak sementara + heap.
- Snippet: `dijkstra`, `bellman_ford`, `floyd_warshall`, `dijkstra_with_state`.
- Latihan: LC 743 Network Delay Time (M), LC 1631 Path With Minimum Effort (M), LC 787 Cheapest Flights
  Within K Stops (M), LC 1334 Find the City With the Smallest Number of Neighbors (M), LC 778 Swim in Rising
  Water (H), HR "Dijkstra: Shortest Reach 2" (H), HR "Floyd : City of Blinding Lights" (H), HR "Jack goes to
  Rapture" (M), HR "Synchronous Shopping" (H).

**f5-06 Minimum Spanning Tree**
- Materi: cut property, Kruskal (sort + DSU), Prim (heap), Prim O(n²) untuk graph padat.
- Snippet: `kruskal`, `prim`.
- Latihan: LC 1584 Min Cost to Connect All Points (M), LC 1489 Find Critical and Pseudo-Critical Edges in
  MST (H), HR "Kruskal (MST): Really Special Subtree" (M), HR "Prim's (MST) : Special Subtree" (M).

**f5-07 Graph Lanjut**
- Materi: bipartite (2-coloring), SCC (Kosaraju/Tarjan iteratif), bridges & articulation points
  (low-link), Euler path (Hierholzer).
- Snippet: `is_bipartite`, `scc_kosaraju`, `bridges`, `euler_path`.
- Latihan: LC 785 Is Graph Bipartite? (M), LC 886 Possible Bipartition (M), LC 1192 Critical Connections in
  a Network (H), LC 332 Reconstruct Itinerary (H), LC 753 Cracking the Safe (H).

### Fase 6 — Greedy (`fase-6-greedy`)

**f6-01 Greedy & Cara Membuktikannya**
- Materi: pilihan lokal optimal, **exchange argument**, counterexample (kapan greedy gagal → DP),
  validasi greedy dengan brute force kecil (lihat f9-03).
- Snippet: `jump_game`, `gas_station`, `candy`.
- Latihan: LC 455 Assign Cookies (E), LC 122 Best Time to Buy and Sell Stock II (M), LC 55 Jump Game (M),
  LC 45 Jump Game II (M), LC 134 Gas Station (M), LC 763 Partition Labels (M), LC 135 Candy (H),
  HR "Luck Balance" (E), HR "Greedy Florist" (M), HR "Max Min" (M), HR "Candies" (M).

**f6-02 Interval & Sweep Line**
- Materi: sort by start vs by end, merge intervals, maksimum interval tak tumpang-tindih, jumlah ruangan
  minimum (heap atau event sweep), sweep line dengan event (+1/−1), skyline.
- Viz: sweep line melintasi interval.
- Snippet: `merge_intervals`, `max_non_overlapping`, `min_rooms_sweep`, `skyline`.
- Latihan: LC 56 Merge Intervals (M), LC 57 Insert Interval (M), LC 435 Non-overlapping Intervals (M),
  LC 452 Minimum Number of Arrows to Burst Balloons (M), LC 1094 Car Pooling (M), LC 218 The Skyline
  Problem (H), HR "Hackerland Radio Transmitters" (M).

**f6-03 Greedy + Heap (Regret Greedy)**
- Materi: ambil dulu, "sesali" dengan heap kalau melanggar batas; scheduling dengan deadline.
- Snippet: `course_schedule_iii`, `min_refuel_stops`, `furthest_building`.
- Latihan: LC 1642 Furthest Building You Can Reach (M), LC 630 Course Schedule III (H), LC 871 Minimum
  Number of Refueling Stops (H), LC 502 IPO (H).

### Fase 7 — Dynamic Programming (`fase-7-dp`)

**f7-01 Cara Berpikir DP**
- Materi: overlapping subproblems + optimal substructure, framework **5 langkah**: state → transisi →
  base case → urutan perhitungan → jawaban. Rekursi → memo → tabulasi → optimasi memori. Cara memilih
  state dari constraint.
- Viz: `TableView` — tabel DP terisi sel demi sel dengan panah dependensi.
- Snippet: `climb_stairs_memo`, `climb_stairs_tab`, `climb_stairs_o1`.
- Latihan: LC 70 Climbing Stairs (E), LC 509 Fibonacci Number (E), LC 746 Min Cost Climbing Stairs (E),
  LC 198 House Robber (M), HR "Fibonacci Modified" (M).

**f7-02 DP 1D**
- Materi: House Robber (dan versi sirkular), Kadane, decode ways, word break, coin change (min & jumlah
  cara), max product subarray.
- Snippet: `house_robber`, `kadane`, `decode_ways`, `word_break`, `coin_change`.
- Latihan: LC 213 House Robber II (M), LC 53 Maximum Subarray (M), LC 91 Decode Ways (M), LC 139 Word Break
  (M), LC 322 Coin Change (M), LC 152 Maximum Product Subarray (M), HR "Max Array Sum" (M), HR "The Coin
  Change Problem" (M), HR "Sam and substrings" (M), HR "Sherlock and Cost" (M).

**f7-03 DP Grid & 2D**
- Materi: path di grid, maximal square, DP dari belakang (dungeon), dua agen bergerak bersamaan
  (cherry pickup → state 3D).
- Snippet: `unique_paths`, `min_path_sum`, `maximal_square`, `dungeon_game`.
- Latihan: LC 62 Unique Paths (M), LC 64 Minimum Path Sum (M), LC 221 Maximal Square (M), LC 174 Dungeon
  Game (H), LC 741 Cherry Pickup (H), HR "Coin on the Table" (M).

**f7-04 Knapsack**
- Materi: 0/1 (iterasi kapasitas mundur), unbounded (maju), bounded (binary splitting), subset sum,
  menghitung cara, knapsack 2 dimensi, kenapa urutan loop mempengaruhi kombinasi vs permutasi.
- Viz: tabel knapsack 0/1.
- Snippet: `knapsack_01`, `knapsack_unbounded`, `subset_sum`, `count_ways_combinations`.
- Latihan: LC 416 Partition Equal Subset Sum (M), LC 494 Target Sum (M), LC 518 Coin Change II (M), LC 474
  Ones and Zeroes (M), LC 1049 Last Stone Weight II (M), LC 879 Profitable Schemes (H), HR "Knapsack" (M).

**f7-05 DP String & Sequence**
- Materi: LIS O(n²) & O(n log n) (patience sorting), LCS, edit distance, longest palindromic subsequence,
  regex/wildcard matching, distinct subsequences, rekonstruksi jawaban dari tabel.
- Viz: tabel LCS + jalur backtrack.
- Snippet: `lis_nlogn`, `lcs`, `edit_distance`, `wildcard_match`.
- Latihan: LC 300 Longest Increasing Subsequence (M), LC 1143 Longest Common Subsequence (M), LC 72 Edit
  Distance (M), LC 516 Longest Palindromic Subsequence (M), LC 354 Russian Doll Envelopes (H), LC 10
  Regular Expression Matching (H), LC 44 Wildcard Matching (H), LC 115 Distinct Subsequences (H),
  HR "Common Child" (M), HR "Abbreviation" (M), HR "The Longest Increasing Subsequence" (H).

**f7-06 Interval DP**
- Materi: `dp[l][r]` dengan iterasi panjang interval, memilih "elemen terakhir" (burst balloons),
  partisi palindrom, merge stones.
- Snippet: `burst_balloons`, `palindrome_partition_min_cuts`, `min_score_triangulation`.
- Latihan: LC 1039 Minimum Score Triangulation of Polygon (M), LC 312 Burst Balloons (H), LC 132 Palindrome
  Partitioning II (H), LC 1000 Minimum Cost to Merge Stones (H), LC 546 Remove Boxes (H).

**f7-07 Bitmask DP**
- Materi: representasi subset dengan bit, iterasi submask, TSP (`dp[mask][i]`), assignment, BFS + mask,
  SOS DP (sum over subsets).
- Snippet: `tsp_bitmask`, `iterate_submasks`, `sos_dp`.
- Latihan: LC 526 Beautiful Arrangement (M), LC 698 Partition to K Equal Sum Subsets (M), LC 847 Shortest
  Path Visiting All Nodes (H), LC 1125 Smallest Sufficient Team (H), LC 1349 Maximum Students Taking Exam
  (H), HR "Synchronous Shopping" (H, kombinasi dengan Dijkstra).

**f7-08 DP on Tree & Rerooting**
- Materi: DP dari anak ke parent (post-order), ambil/tidak ambil node, **rerooting** (jawaban untuk setiap
  akar dalam O(n)), versi iteratif untuk n besar.
- Viz: nilai DP mengalir naik, lalu turun saat rerooting.
- Snippet: `tree_dp_independent_set`, `rerooting_sum_distances`.
- Latihan: LC 337 House Robber III (M), LC 968 Binary Tree Cameras (H), LC 834 Sum of Distances in Tree (H),
  HR "Kingdom Division" (H).

**f7-09 Digit DP & Counting DP**
- Materi: state (pos, tight, started, ...), menghitung bilangan ≤ N dengan sifat tertentu, `f(R) − f(L−1)`,
  DP menghitung dengan modulo, kombinatorika + DP.
- Snippet: `digit_dp_template`, `count_digit_one`.
- Latihan: LC 233 Number of Digit One (H), LC 902 Numbers At Most N Given Digit Set (H), LC 1012 Numbers With
  Repeated Digits (H), LC 600 Non-negative Integers without Consecutive Ones (H), HR "Lego Blocks" (M),
  HR "Red John is Back" (M), HR "Decibinary Numbers" (H).

**f7-10 DP State Machine & Optimasi DP**
- Materi: state machine (saham: hold/sold/cooldown, K transaksi), optimasi dengan prefix sum, optimasi
  dengan monotonic deque, pengenalan Convex Hull Trick & Knuth (opsional, ringkas).
- Snippet: `stock_k_transactions`, `stock_cooldown`, `constrained_subsequence_sum`.
- Latihan: LC 121 Best Time to Buy and Sell Stock (E), LC 309 Best Time ... with Cooldown (M), LC 714 ...
  with Transaction Fee (M), LC 123 Best Time ... III (H), LC 188 Best Time ... IV (H), LC 1425 Constrained
  Subsequence Sum (H), HR "Stock Maximize" (M), HR "Two Robots" (M), HR "Bricks Game" (M).

### Fase 8 — Advanced (`fase-8-advanced`)

**f8-01 Bit Manipulation**
- Materi: AND/OR/XOR/shift, cek/set/clear bit, lowbit `x & -x`, popcount, sifat XOR (a^a=0), XOR prefix,
  bit per posisi (hitung kontribusi tiap bit), TS: operator bit 32-bit signed (`>>>`, BigInt untuk > 32 bit).
- Snippet: `bit_tricks`, `single_number`, `xor_range`, `count_bits_dp`.
- Latihan: LC 136 Single Number (E), LC 191 Number of 1 Bits (E), LC 338 Counting Bits (E), LC 371 Sum of
  Two Integers (M), LC 201 Bitwise AND of Numbers Range (M), LC 1310 XOR Queries of a Subarray (M),
  HR "Lonely Integer" (E), HR "Sum vs XOR" (E), HR "Counter game" (M), HR "AND Product" (M),
  HR "Xor-sequence" (M), HR "Sansa and XOR" (M).

**f8-02 Number Theory & Kombinatorika**
- Materi: sieve of Eratosthenes, smallest prime factor, faktorisasi, modpow, modular inverse (Fermat),
  nCr mod p dengan faktorial prekomputasi, Catalan, inklusi-eksklusi, pigeonhole. TS: semua perkalian
  modulo pakai `mulmod`.
- Snippet: `sieve`, `spf_factorize`, `mod_pow`, `ncr_mod`.
- Toolkit: modul `Combinatorics` (fact, invFact, nCr) Python & TS.
- Latihan: LC 204 Count Primes (M), LC 1922 Count Good Numbers (M), LC 62 Unique Paths (M, versi nCr),
  HR "Maximum Palindromes" (M), HR "Summing Pieces" (M), HR "Construct the Array" (M), HR "Prime XOR" (M).

**f8-03 Fenwick Tree (Binary Indexed Tree)**
- Materi: lowbit, point update + prefix query, range update + point query, range update + range query (dua
  BIT), inversion count, k-th element / ordered set lewat BIT + coordinate compression.
- Viz: rentang tanggung jawab tiap indeks BIT.
- Snippet: `fenwick`, `fenwick_range_update`, `count_inversions_bit`, `fenwick_kth`.
- Toolkit: `Fenwick` Python & TS.
- Latihan: LC 307 Range Sum Query - Mutable (M), LC 315 Count of Smaller Numbers After Self (H), LC 493
  Reverse Pairs (H), LC 327 Count of Range Sum (H), LC 1649 Create Sorted Array through Instructions (H),
  HR "Insertion Sort Advanced Analysis" (H).

**f8-04 Segment Tree**
- Materi: build/query/update rekursif & iteratif, node gabungan (sum/min/max/gcd/"max subarray dalam node"),
  **lazy propagation** (range add, range assign), segment tree on values, dynamic segment tree (konsep).
- Viz: pohon segment tree — node yang dikunjungi saat query/update.
- Snippet: `segment_tree_iterative`, `segment_tree_lazy`.
- Toolkit: `SegTree` generik (monoid) & `LazySegTree` Python & TS.
- Latihan: LC 307 Range Sum Query - Mutable (M), LC 732 My Calendar III (H), LC 699 Falling Squares (H),
  LC 715 Range Module (H), LC 2407 Longest Increasing Subsequence II (H).

**f8-05 Sparse Table, Sqrt Decomposition & Query Offline**
- Materi: sparse table O(1) RMQ, sqrt decomposition, Mo's algorithm (pengenalan), memproses query offline
  secara terurut.
- Snippet: `sparse_table`, `sqrt_decomposition`.
- Latihan: LC 1157 Online Majority Element In Subarray (H), LC 1847 Closest Room (H), LC 2421 Number of Good
  Paths (H).

**f8-06 LCA & Binary Lifting**
- Materi: tabel `up[k][v]`, k-th ancestor, LCA dalam O(log n), jarak dua node, agregat di path
  (min/max dengan lifting).
- Viz: lompatan 2^k di tree.
- Snippet: `binary_lifting_lca`, `kth_ancestor`.
- Latihan: LC 236 LCA of a Binary Tree (M), LC 1483 Kth Ancestor of a Tree Node (H), LC 2846 Minimum Edge
  Weight Equilibrium Queries in a Tree (H).

**f8-07 String Algorithms**
- Materi: prefix function (KMP), Z-function, rolling hash (double mod; TS wajib `mulmod`/BigInt),
  Manacher, pengenalan Aho-Corasick & suffix array (bonus, ringkas).
- Viz: pembentukan tabel prefix function.
- Snippet: `kmp`, `z_function`, `rolling_hash`, `manacher`.
- Latihan: LC 28 Find the Index of the First Occurrence in a String (E), LC 459 Repeated Substring Pattern
  (E), LC 5 Longest Palindromic Substring (M), LC 647 Palindromic Substrings (M), LC 214 Shortest Palindrome
  (H), LC 1392 Longest Happy Prefix (H), LC 1044 Longest Duplicate Substring (H), HR "Determining DNA Health"
  (H, bonus Aho-Corasick).

**f8-08 Teknik Lanjut Lainnya**
- Materi: meet-in-the-middle, coordinate compression lanjut, kontribusi per elemen, matrix exponentiation
  (rekurensi linear untuk n sangat besar), game theory dasar (Nim, Grundy).
- Snippet: `meet_in_middle_subset_sum`, `matrix_pow`, `grundy`.
- Latihan: LC 1755 Closest Subsequence Sum (H), LC 805 Split Array With Same Average (H), LC 2035 Partition
  Array Into Two Arrays to Minimize Sum Difference (H), LC 877 Stone Game (M), HR "Game of Stones" (E),
  HR "Nimble Game" (M).

### Fase 9 — Strategi Problem Solving (`fase-9-strategi`)

**f9-01 Framework Menghadapi Soal Baru**
- Materi: 7 langkah: pahami → contoh manual → constraint → target kompleksitas → brute force → cari
  bottleneck → cocokkan pola → koding → uji edge case. Contoh penerapan pada 2 soal.
- Snippet: tidak wajib.

**f9-02 Peta Pola (Pattern Recognition Map)**
- Materi: tabel besar "sinyal → teknik" (dibangun otomatis dari frontmatter `signals` semua lesson +
  teks pengantar), pohon keputusan: data terurut? kontigu? graph? optimasi atas pilihan? dll.
- Komponen: tertanam ke halaman Pattern Finder.

**f9-03 Debugging, Stress Testing & Performa**
- Materi: membedakan WA/TLE/RE/MLE, generator input acak + brute force + pembanding, edge case checklist
  (kosong, 1 elemen, semua sama, sudah terurut/terbalik, nilai maksimum, negatif, overflow), tips performa
  Python (hindari rekursi dalam, local variable, I/O sekaligus) & TS (typed array, hindari `shift`).
- Snippet: `stress_test.py`, `stress_test.ts`.

**f9-04 Studi Kasus Soal Hard & Rencana Latihan**
- Materi: 8 soal Hard dibedah sebagai **kombinasi pola**, misalnya: LC 42 (two pointers / monotonic stack),
  LC 239 (monotonic deque), LC 76 (sliding window + hashing), LC 295 (two heaps), LC 4 (binary search),
  LC 1235 Maximum Profit in Job Scheduling (sort + DP + binary search), LC 312 (interval DP), LC 1293
  (BFS + state). Plus rencana latihan 12 minggu, spaced repetition, dan mock contest.

## 9. Toolkit (halaman `toolkit.mdx`, file di `snippets/toolkit/`)

| Struktur/Util | Python | TypeScript | Dibuat di sesi |
|---|---|---|---|
| Fast I/O template | ✅ | ✅ | 05 |
| `mulmod`, `modPow` (BigInt-safe) | (pakai `pow`) | ✅ | 05 / 13 |
| `Deque` (ring buffer) | (pakai `collections.deque`) | ✅ | 06 |
| `MinHeap<T>` dengan comparator | (pakai `heapq`) | ✅ | 08 |
| `buildTree` / `ListNode` helper (format LeetCode) | ✅ | ✅ | 06 / 08 |
| `Trie` | ✅ | ✅ | 08 |
| `DSU` | ✅ | ✅ | 09 |
| `Fenwick` | ✅ | ✅ | 13 |
| `SegTree` (monoid) & `LazySegTree` | ✅ | ✅ | 13 |
| `SortedList` sederhana (bucket/sqrt) | ✅ | ✅ | 13 |
| `Combinatorics` (fact, invFact, nCr) | ✅ | ✅ | 13 |
| `SparseTable`, `BinaryLifting` | ✅ | ✅ | 14 |

Semua item toolkit wajib punya test (termasuk test acak vs brute force untuk struktur data).

## 10. Definition of Done

**Per lesson**
- [ ] Frontmatter lengkap & valid (schema lolos `astro check`).
- [ ] Anatomi 8 bagian lengkap sesuai `docs/LESSON_TEMPLATE.mdx`.
- [ ] Semua snippet Python & TS ada, lolos test, tampil lewat `<CodeTabs>`.
- [ ] Visualizer ada untuk lesson di **daftar viz prioritas v1.0** (§13); viz lain boleh menyusul di v1.1.
- [ ] Mengikuti design system (`docs/DESIGN.md`): tidak ada warna/ukuran hard-coded di luar token.
- [ ] Minimal 4 soal latihan bertingkat; tidak ada soal premium; URL berformat benar.
- [ ] Klaim kompleksitas dicek ulang.
- [ ] Tampil benar di mobile (lebar 375px) & dark mode.

**Per sesi**: semua quality gate di `CLAUDE.md` lolos + `CHECKLIST.md` diperbarui.

## 11. Di luar scope (mungkin nanti)

Akun/login & sinkronisasi cloud, judge otomatis dengan test case tersembunyi, bahasa selain Python/TS,
konten C++/Java, forum/komentar.

## 12. Keputusan (ADR)

Catat setiap keputusan yang menyimpang dari plan, format: `YYYY-MM-DD — keputusan — alasan`.

- 2026-12-03 — Stack Astro + Starlight + React islands, snippet sebagai file teruji — situs konten dengan
  sedikit interaktivitas; kode harus terbukti benar.
- 2026-12-03 — Hosting di Hugging Face Space (bukan GitHub Pages) — permintaan pemilik. Dicek di dokumentasi
  HF: membuat Docker Space baru butuh plan berbayar, tapi pemilik sudah punya Docker Space
  `PetaniHandal/ocr-services` → dipakai ulang dan isinya ditimpa (instruksi pemilik). Static Space tetap jadi
  cadangan gratis (lihat `docs/DEPLOY_HF.md`).
- 2026-12-03 — UI dirancang dulu di artifact (Sesi 02) dengan skill desain, wajib lolos aturan anti-"AI slop"
  di `docs/DESIGN.md` sebelum diimplementasi.
- 2026-12-03 — Target rilis v1.0 dalam 3–5 hari → konten per fase dikerjakan **paralel** di branch terpisah
  setelah fondasi (Sesi 01–04) selesai; Playground & sebagian visualizer dipindah ke v1.1.

- 2026-12-03 — Versi terpasang di Sesi 01: Astro 7.4, Starlight 0.43, React 19, Vitest 5, TypeScript 6 — versi stabil
  terbaru saat scaffold. Catatan API: sidebar autogenerate harus berbentuk `{ label, items: [{ autogenerate }] }`
  (Starlight ≥ 0.39 menolak `autogenerate` + `label` sekaligus).

- 2026-12-03 — Rilis **agile/bertahap** (permintaan pemilik): situs dirilis setelah kursus wajib/awal + visualizer + web
  sudah bisa dipakai; sisanya ditambah/diperbarui bertahap (deploy otomatis setiap merge ke `main`). Menggantikan
  target "59 lesson lengkap sebelum rilis". Lihat §13.
- 2026-12-03 — Desain final C disetujui sebagai rancangan dengan catatan revisi (UI lebih sederhana, visualizer
  ringkas by default dan animasi lebih hidup) — lihat `docs/DESIGN.md §6.11`.

## 13. Timeline rilis & scope

> **Pendekatan rilis (agile, menggantikan target "semua 59 lesson sebelum rilis"):**
> - **Rilis 0.1 (MVP):** web bisa dipakai + kursus wajib/awal + visualizer-nya: Sesi 03 (design system), 04
>   (viz framework + f1-03), lane 05 (Fase 0), 06 (Fase 1), dan 07 bagian Fase 2 (f2-01..04, termasuk viz Binary
>   Search), plus Beranda/Roadmap/Mulai-di-sini versi sederhana. Viz prioritas MVP: f0-01, f1-03, f1-04, f1-07,
>   f2-03.
> - Setelah itu **tambah bertahap**: Fase 3 → 4 → 5 → 6 → 7 → 8 → 9, Cheatsheet, Pattern Finder, Playground.
>   Setiap lane yang lolos CI di-merge dan otomatis ter-deploy; tidak ada "rilis besar".
> - Hanya konten yang sudah selesai dan teruji yang tampil di sidebar/Roadmap; fase yang belum ada ditandai
>   "segera hadir".
> - Tabel hari di bawah adalah perkiraan awal, bukan batas rilis.

**Target (awal, kini perkiraan):** v1.0 publik di Hugging Face dalam **3–5 hari** (paling cepat H4, paling lambat H5).

| Hari | Sesi | Hasil akhir hari itu |
|---|---|---|
| H1 | 01 Scaffold + deploy HF · 02 Desain di artifact (**gate: pemilik menyetujui desain**) · 03 Design system + komponen konten | Situs kerangka sudah live di HF dengan tampilan final |
| H2 | 04 Viz framework + lesson acuan f1-03 (pagi) → lane paralel 05–09 | Fase 0–6 sedang dikerjakan |
| H3 | Sisa lane 05–09 + lane 10–14 | Semua 59 lesson ter-merge ke `main` |
| H4 | 15 Integrasi halaman global · 16 QA → **rilis v1.0** | Live, link siap dibagikan |
| H5 | Buffer: perbaikan hasil QA / lane yang molor | Batas rilis paling lambat |

**Paralelisasi:** setelah Sesi 04 di-merge, lane 05–14 tidak saling bergantung (lesson, snippet, item toolkit,
dan log masing-masing ada di folder sendiri). Jalankan beberapa sesi agent sekaligus, satu lane per sesi,
satu branch (`lane/sNN-<slug>`), satu PR. CI wajib hijau sebelum merge.

**Scope v1.0 (wajib):** 59 lesson lengkap (teks, snippet teruji, latihan), toolkit, Roadmap papan latihan,
Cheatsheet, Pattern Finder, progress, desain final, deploy HF.

**Viz prioritas v1.0 (12):** f0-01 grafik pertumbuhan · f1-03 two pointers · f1-04 sliding window ·
f1-07 monotonic stack · f2-03 binary search · f3-02 pohon keputusan · f4-01 traversal · f4-03 heap ·
f5-01 BFS/DFS · f5-05 Dijkstra · f7-01 tabel DP · f7-05 LCS. Lesson lain cukup diagram statis (SVG/tabel)
di v1.0.

**Backlog v1.1 (setelah rilis):** Playground/code runner (Sesi 17), visualizer sisanya (Sesi 18), verifikasi
semua link soal secara menyeluruh (Sesi 19), Lighthouse ≥ 90 di semua halaman.

## 14. Desain (ringkas)

Detail lengkap di `docs/DESIGN.md`. Intinya:
- Dirancang dulu sebagai artifact di Sesi 02 memakai skill `design:design-system`, `design:ux-copy`,
  `design:design-critique`, dan `design:accessibility-review`; pemilik memilih arah sebelum implementasi.
- Arah terpilih (Sesi 02 putaran 2): **papan latihan (heatmap)**, gelap ala editor (Geist + Geist Mono,
  hitam kehijauan `#121412`, skala hijau 4 tingkat, oranye untuk "berikutnya"). Fase = baris, lesson = kotak
  yang makin pekat sesuai latihan dicentang. Tanpa streak/kalender aktivitas.
- Setiap penjelasan algoritma disertai visualisasi yang benar-benar menambah pemahaman; semua viz memakai satu
  bahasa visual (status kandidat/aktif/dibandingkan/dibuang/selesai, label pointer, sorotan baris kode, mode
  "Tebak dulu"), lihat `docs/DESIGN.md §6.6`.
- Artifact desain final: https://claude.ai/artifact/BA4oEZDJE4zsKb8NjE3qkE (versi `1796298821-f07c`, disetujui pemilik 2026-12-03 sebagai rancangan dengan catatan revisi: `docs/DESIGN.md §6.11`).
- Aturan anti-"AI slop" wajib dipatuhi di semua halaman.
