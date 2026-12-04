/**
 * Viz f1-02: (1) hash table dari nol: fungsi hash menghitung nomor bucket, tabrakan menumpuk di bucket yang sama;
 * (2) Two Sum dengan peta komplemen: satu lintasan, tiap elemen cukup satu pencarian.
 */
import type { ArrayData, Frame } from '../types';

export const HASH_SIZE = 5;
export const HASH_MAX_KEYS = 8;

export type HashData = {
  size: number;
  buckets: string[][];
  /** bucket yang sedang dipakai di frame ini */
  hot: number | null;
  /** kunci yang sedang disisipkan/dicari */
  current: string | null;
  /** kunci di bucket yang sedang dicocokkan */
  matching: string | null;
  found: boolean | null;
};

export const HASH_CODE = [
  'def h(key, size):',
  '    return sum(ord(c) for c in key) % size',
  'insert: buckets[h(key)].append(key)',
  'lookup: for k in buckets[h(key)]:',
  '            if k == key: return True',
  '        return False',
] as const;

export const hashKey = (key: string, size = HASH_SIZE): number =>
  [...key].reduce((s, c) => s + c.charCodeAt(0), 0) % size;

export function hashTableFrames(keys: string[], probe: string): Frame<HashData>[] {
  const buckets: string[][] = Array.from({ length: HASH_SIZE }, () => []);
  const f: Frame<HashData>[] = [];
  const snap = (
    hot: number | null,
    current: string | null,
    matching: string | null = null,
    found: boolean | null = null,
  ): HashData => ({
    size: HASH_SIZE,
    buckets: buckets.map((b) => [...b]),
    hot,
    current,
    matching,
    found,
  });
  f.push({
    state: snap(null, null),
    message: `Hash table = array dengan ${HASH_SIZE} bucket + fungsi h(key) yang mengubah kunci menjadi nomor bucket. Mencari tidak perlu memindai semua isi: cukup loncat ke satu bucket.`,
    line: 1,
    vars: { bucket: HASH_SIZE, kunci: 0 },
  });
  let collisions = 0;
  for (const key of keys) {
    const total = [...key].reduce((s, c) => s + c.charCodeAt(0), 0);
    const h = total % HASH_SIZE;
    f.push({
      state: snap(h, key),
      message: `h("${key}") = (${[...key].map((c) => c.charCodeAt(0)).join(' + ')}) mod ${HASH_SIZE} = ${total} mod ${HASH_SIZE} = ${h}. Kunci ini harus masuk bucket ${h}.`,
      line: 2,
      vars: { key, jumlah: total, bucket: h },
      question: {
        text: `Bucket nomor berapa untuk "${key}"?`,
        options: [String(h), String((h + 1) % HASH_SIZE), String((h + 2) % HASH_SIZE)],
        answer: 0,
        why: `Jumlah kode karakter ${total}, sisa bagi ${HASH_SIZE} adalah ${h}.`,
      },
    });
    const clash = buckets[h]!.length > 0;
    if (clash) collisions++;
    buckets[h]!.push(key);
    f.push({
      state: snap(h, key),
      message: clash
        ? `Bucket ${h} sudah berisi kunci lain: TABRAKAN. Dua kunci berbeda boleh punya nomor bucket sama; keduanya disimpan berantai di bucket itu.`
        : `Bucket ${h} kosong, "${key}" masuk. Tidak ada kunci lain yang perlu dicek.`,
      line: 3,
      vars: { key, bucket: h, tabrakan: collisions },
    });
  }
  const lookup = (q: string) => {
    const h = hashKey(q);
    f.push({
      state: snap(h, q),
      message: `Cari "${q}": hitung h("${q}") = ${h}. Langsung loncat ke bucket ${h}, tanpa melihat bucket lain.`,
      line: 4,
      vars: { cari: q, bucket: h },
    });
    let seen = 0;
    for (const k of buckets[h]!) {
      seen++;
      const eq = k === q;
      f.push({
        state: snap(h, q, k, eq ? true : null),
        message: eq
          ? `"${k}" sama dengan "${q}": ketemu setelah ${seen} perbandingan.`
          : `"${k}" bukan "${q}", lanjut ke kunci berikutnya di bucket yang sama.`,
        line: 5,
        vars: { cari: q, perbandingan: seen },
      });
      if (eq) return;
    }
    f.push({
      state: snap(h, q, null, false),
      message: `Bucket ${h} habis dipindai (${seen} perbandingan) dan "${q}" tidak ada. Kunci tidak mungkin ada di bucket lain, karena h("${q}") selalu menunjuk bucket ${h}.`,
      line: 6,
      vars: { cari: q, perbandingan: seen },
    });
  };
  if (keys.length) lookup(keys[0]!);
  lookup(probe);
  const longest = Math.max(...buckets.map((b) => b.length));
  f.push({
    state: snap(null, null),
    message: `Rata-rata isi bucket = ${keys.length}/${HASH_SIZE} = ${(keys.length / HASH_SIZE).toFixed(1)} (load factor); bucket terpanjang ${longest}. Hash table nyata memperbesar jumlah bucket saat load factor naik, sehingga pencarian rata-rata O(1). Hash buruk yang menumpuk semua kunci di satu bucket membuat pencarian O(n).`,
    vars: { tabrakan: collisions, 'bucket terpanjang': longest },
  });
  return f;
}

// ---- Two Sum dengan peta ----

export type TwoSumData = ArrayData & { map: [number, number][]; need: number | null };
export const TWO_SUM_CODE = [
  'def two_sum(nums, target):',
  '    seen = {}                      # nilai -> indeks',
  '    for i, x in enumerate(nums):',
  '        need = target - x',
  '        if need in seen:',
  '            return [seen[need], i]',
  '        seen[x] = i',
] as const;

export function twoSumFrames(nums: number[], target: number): Frame<TwoSumData>[] {
  const f: Frame<TwoSumData>[] = [];
  const seen = new Map<number, number>();
  const cells = (cur = -1, hit = -1, matched: number[] = []): ArrayData['cells'] =>
    nums.map((v, i) => ({
      v,
      ...(matched.includes(i)
        ? { status: 'selesai' as const }
        : i === cur
          ? { status: 'aktif' as const }
          : i === hit
            ? { status: 'banding' as const }
            : i < cur
              ? { status: 'kandidat' as const }
              : {}),
    }));
  const snapMap = (): [number, number][] => [...seen.entries()];
  f.push({
    state: { cells: cells(), pointers: {}, map: [], need: null },
    message: `Target ${target}. Alih-alih mencari pasangan dengan loop kedua (O(n²)), simpan apa yang sudah dilihat di hash map supaya "adakah target - x?" dijawab dalam O(1).`,
    line: 2,
    vars: { target },
  });
  for (let i = 0; i < nums.length; i++) {
    const x = nums[i]!;
    const need = target - x;
    const hit = seen.get(need);
    f.push({
      state: { cells: cells(i, hit ?? -1), pointers: { i }, moved: ['i'], map: snapMap(), need },
      message:
        hit !== undefined
          ? `x = ${x}, butuh ${need}. ${need} ada di map (indeks ${hit}).`
          : `x = ${x}, butuh ${need}. ${need} belum ada di map.`,
      line: 4,
      vars: { i, x, need, 'need di map': hit !== undefined },
      question: {
        text: `x = ${x}: apakah ${need} sudah ada di map?`,
        options: ['Sudah ada', 'Belum ada'],
        answer: hit !== undefined ? 0 : 1,
        why:
          hit !== undefined
            ? `${need} dimasukkan saat i = ${hit}; jadi ${need} + ${x} = ${target}.`
            : `Map hanya berisi elemen sebelum indeks ${i}: ${
                snapMap()
                  .map(([k]) => k)
                  .join(', ') || '(kosong)'
              }.`,
      },
    });
    if (hit !== undefined) {
      f.push({
        state: { cells: cells(i, -1, [hit, i]), pointers: { i }, map: snapMap(), need },
        message: `Pasangan ditemukan: indeks ${hit} dan ${i}, ${need} + ${x} = ${target}. Satu lintasan, ${i + 1} langkah.`,
        line: 6,
        vars: { jawaban: `[${hit}, ${i}]` },
      });
      return f;
    }
    seen.set(x, i);
    f.push({
      state: { cells: cells(i), pointers: { i }, map: snapMap(), need: null },
      message: `Simpan ${x} → indeks ${i} untuk elemen-elemen berikutnya.`,
      line: 7,
      vars: { i, ukuran_map: seen.size },
    });
  }
  f.push({
    state: {
      cells: nums.map((v) => ({ v, status: 'buang' as const })),
      pointers: {},
      map: snapMap(),
      need: null,
    },
    message: 'Semua elemen sudah diperiksa dan tidak ada pasangan yang berjumlah target.',
    line: 7,
    vars: { jawaban: 'tidak ada' },
  });
  return f;
}
