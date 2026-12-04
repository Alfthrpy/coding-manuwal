/**
 * Logika murni untuk viz Big-O (f0-01): fungsi pertumbuhan, estimasi waktu, n maksimum, kuis.
 * UI di src/components/viz/BigOViz.tsx dan BigOQuiz.tsx.
 */

export type GrowthId = 'const' | 'log' | 'lin' | 'nlogn' | 'quad' | 'exp';

export type Growth = {
  id: GrowthId;
  label: string;
  /** jumlah operasi untuk ukuran input n (n >= 1) */
  ops: (n: number) => number;
};

export const GROWTH: readonly Growth[] = [
  { id: 'const', label: 'O(1)', ops: () => 1 },
  { id: 'log', label: 'O(log n)', ops: (n) => Math.log2(n) },
  { id: 'lin', label: 'O(n)', ops: (n) => n },
  { id: 'nlogn', label: 'O(n log n)', ops: (n) => n * Math.log2(n) },
  { id: 'quad', label: 'O(n²)', ops: (n) => n * n },
  { id: 'exp', label: 'O(2ⁿ)', ops: (n) => Math.pow(2, n) },
] as const;

export function growthById(id: GrowthId): Growth {
  const g = GROWTH.find((x) => x.id === id);
  if (!g) throw new Error(`fungsi pertumbuhan tidak dikenal: ${id}`);
  return g;
}

/** Kecepatan kasar: operasi sederhana per detik. Python ~10^7, TypeScript/Node ~10^8. */
export const SPEED = { python: 1e7, typescript: 1e8 } as const;
export type Lang = keyof typeof SPEED;

export function estimateSeconds(ops: number, lang: Lang): number {
  return ops / SPEED[lang];
}

export type Verdict = 'aman' | 'mepet' | 'lambat';

/** aman: <= 30% batas waktu; mepet: sampai batas; lambat: lewat batas. */
export function verdict(seconds: number, limitSeconds: number): Verdict {
  if (seconds <= limitSeconds * 0.3) return 'aman';
  if (seconds <= limitSeconds) return 'mepet';
  return 'lambat';
}

const SUPER = '⁰¹²³⁴⁵⁶⁷⁸⁹';
const superscript = (n: number): string =>
  String(n)
    .split('')
    .map((c) => (c === '-' ? '⁻' : SUPER[Number(c)]!))
    .join('');

/** 950 -> "950", 1_500_000 -> "1,5 × 10⁶". Infinity (di atas ~10³⁰⁸) -> "lebih dari 10³⁰⁸". */
export function formatCount(x: number): string {
  if (!Number.isFinite(x)) return 'lebih dari 10³⁰⁸';
  if (x < 1000) return Number.isInteger(x) ? String(x) : x.toFixed(1).replace('.', ',');
  const exp = Math.floor(Math.log10(x));
  const mant = x / Math.pow(10, exp);
  return `${mant.toFixed(1).replace('.', ',')} × 10${superscript(exp)}`;
}

const MINUTE = 60;
const HOUR = 3600;
const DAY = 86400;
const YEAR = 365 * DAY;

/** Durasi ramah baca, bahasa Indonesia. */
export function formatDuration(sec: number): string {
  if (!Number.isFinite(sec)) return 'jauh melebihi umur alam semesta';
  const num = (v: number) => (v < 10 ? v.toFixed(1).replace('.', ',') : String(Math.round(v)));
  if (sec < 1e-3) return 'kurang dari 1 ms';
  if (sec < 1) return `${num(sec * 1000)} ms`;
  if (sec < MINUTE) return `${num(sec)} detik`;
  if (sec < HOUR) return `${num(sec / MINUTE)} menit`;
  if (sec < DAY) return `${num(sec / HOUR)} jam`;
  if (sec < YEAR) return `${num(sec / DAY)} hari`;
  const years = sec / YEAR;
  return years < 1e6 ? `${num(years)} tahun` : `${formatCount(years)} tahun`;
}

/** n terbesar (bilangan bulat >= 1) dengan ops(n) <= budget; null bila n sebesar 10^18 pun masih muat. */
export function maxN(g: Growth, budget: number): number | null {
  const CAP = 1e18;
  if (g.ops(CAP) <= budget) return null;
  if (g.ops(1) > budget) return 0;
  let lo = 1;
  let hi = CAP;
  while (lo < hi) {
    const mid = Math.floor((lo + hi + 1) / 2);
    if (g.ops(mid) <= budget) lo = mid;
    else hi = mid - 1;
  }
  return lo;
}

/** Slider logaritmik: posisi 0..90 -> n = 10^(pos/10) dibulatkan (1 .. 10^9). */
export function nFromSlider(pos: number): number {
  return Math.round(Math.pow(10, pos / 10));
}

export type ChartPoint = { x: number; y: number };

/**
 * Titik kurva untuk grafik n = 1..xMax, nilai y diklip ke yMax. `clipped` menandai titik pertama
 * yang melewati yMax (kurva "keluar dari grafik"); titik sesudahnya tidak dikembalikan.
 */
export function curvePoints(
  g: Growth,
  xMax: number,
  yMax: number,
  steps = 60,
): { points: ChartPoint[]; exitsAt: number | null } {
  const points: ChartPoint[] = [];
  let exitsAt: number | null = null;
  for (let i = 0; i <= steps; i++) {
    const n = 1 + ((xMax - 1) * i) / steps;
    const y = g.ops(n);
    if (y > yMax) {
      // titik potong dengan tepi atas lewat interpolasi linear dengan titik sebelumnya
      const prev = points[points.length - 1];
      if (prev) {
        const t = (yMax - prev.y) / (y - prev.y);
        points.push({ x: prev.x + t * (n - prev.x), y: yMax });
      }
      exitsAt = n;
      break;
    }
    points.push({ x: n, y });
  }
  return { points, exitsAt };
}

// ---- Kuis ----

export type QuizItem = {
  id: string;
  /** potongan kode (Python) atau pertanyaan */
  prompt: string;
  code?: string;
  options: string[];
  answer: number;
  why: string;
};

export const QUIZ: readonly QuizItem[] = [
  {
    id: 'q1',
    prompt: 'Berapa kompleksitas waktu fungsi ini terhadap n = len(nums)?',
    code: 'total = 0\nfor x in nums:\n    total += x',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    answer: 2,
    why: 'Satu loop yang menyentuh tiap elemen tepat sekali, jadi n langkah.',
  },
  {
    id: 'q2',
    prompt: 'Berapa kompleksitas waktunya?',
    code: 'for i in range(n):\n    for j in range(i + 1, n):\n        if nums[i] == nums[j]:\n            count += 1',
    options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
    answer: 2,
    why: 'Jumlah pasangan (i, j) adalah n(n−1)/2. Konstanta 1/2 dibuang, sisanya n².',
  },
  {
    id: 'q3',
    prompt: 'Berapa kompleksitas waktunya?',
    code: 'while n > 1:\n    n //= 2\n    steps += 1',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(√n)'],
    answer: 1,
    why: 'n dibagi dua tiap langkah, jadi berhenti setelah sekitar log₂ n langkah.',
  },
  {
    id: 'q4',
    prompt: 'Berapa kompleksitas waktunya? Perhatikan loop dalamnya.',
    code: 'for ch in s:              # n = len(s)\n    for k in range(26):\n        table[k] += (ord(ch) - 97 == k)',
    options: ['O(26)', 'O(n)', 'O(n²)', 'O(n · 26²)'],
    answer: 1,
    why: 'Loop dalam selalu 26 langkah, itu konstanta. Total 26n, yaitu O(n).',
  },
  {
    id: 'q5',
    prompt:
      'Soal: n ≤ 200.000, batas waktu 1 detik, kamu pakai Python. Algoritma mana yang realistis?',
    options: ['O(n²)', 'O(n log n)', 'O(2ⁿ)', 'O(n³)'],
    answer: 1,
    why: 'n log n ≈ 3,5 × 10⁶ operasi, aman. n² = 4 × 10¹⁰ jauh melewati sekitar 10⁷ operasi per detik di Python.',
  },
  {
    id: 'q6',
    prompt:
      'Soal: n ≤ 20 dan kamu diminta mencoba semua subset. Apa tebakan kompleksitas yang masuk akal?',
    options: ['O(n)', 'O(n²)', 'O(2ⁿ · n)', 'O(log n)'],
    answer: 2,
    why: 'Ada 2ⁿ subset, dan memproses tiap subset bisa makan O(n). 2²⁰ × 20 ≈ 2 × 10⁷, masih muat.',
  },
  {
    id: 'q7',
    prompt: 'Fungsi rekursif ini dipanggil dengan fib(40) tanpa memoization. Kompleksitasnya?',
    code: 'def fib(n):\n    if n < 2:\n        return n\n    return fib(n - 1) + fib(n - 2)',
    options: ['O(n)', 'O(n²)', 'O(2ⁿ) (kira-kira)', 'O(log n)'],
    answer: 2,
    why: 'Tiap panggilan bercabang dua dan kedalamannya n, jadi jumlah panggilan tumbuh eksponensial (tepatnya ≈ 1,6ⁿ, dan batas atasnya 2ⁿ).',
  },
];
