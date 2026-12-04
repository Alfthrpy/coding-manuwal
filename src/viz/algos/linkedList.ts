/**
 * Viz f1-09: linked list. 'reverse' = membalik panah satu per satu dengan tiga penunjuk (prev, cur, nxt);
 * 'floyd' = deteksi siklus (slow 1 langkah, fast 2 langkah) lalu cari awal siklus.
 */
import type { Frame, ListData, ListNodeData, Status } from '../types';

export type ListMode = 'reverse' | 'floyd';
export type ListFrame = Frame<ListData>;
export const LIST_MAX = 8;

export const LIST_CODE: Record<ListMode, readonly string[]> = {
  reverse: [
    'prev, cur = None, head',
    'while cur:',
    '    nxt = cur.next      # simpan, sebelum panah diubah',
    '    cur.next = prev     # balik panah',
    '    prev, cur = cur, nxt',
    'return prev',
  ],
  floyd: [
    'slow = fast = head',
    'while fast and fast.next:',
    '    slow = slow.next; fast = fast.next.next',
    '    if slow is fast: break     # bertemu: ada siklus',
    '# cari awal siklus:',
    'p = head',
    'while p is not slow: p = p.next; slow = slow.next',
  ],
};

const nodes = (vals: number[], st: Record<number, Status> = {}): ListNodeData[] =>
  vals.map((v, i) => ({ v, ...(st[i] ? { status: st[i] } : {}) }));

export function reverseFrames(vals: number[]): ListFrame[] {
  const n = vals.length;
  const next: (number | null)[] = vals.map((_, i) => (i + 1 < n ? i + 1 : null));
  const f: ListFrame[] = [];
  const done = new Set<number>();
  const st = (extra: Record<number, Status> = {}): Record<number, Status> => {
    const o: Record<number, Status> = {};
    done.forEach((i) => (o[i] = 'selesai'));
    return { ...o, ...extra };
  };
  let prev: number | null = null;
  let cur: number | null = n ? 0 : null;
  const snap = (nx: number | null | undefined, extra: Record<number, Status> = {}): ListData => ({
    nodes: nodes(vals, st(extra)),
    next: [...next],
    pointers: { prev, cur, ...(nx !== undefined ? { nxt: nx } : {}) },
  });
  f.push({
    state: snap(undefined),
    message: n
      ? 'Membalik list = membalik arah tiap panah. Kita butuh tiga penunjuk: prev (sudah dibalik), cur (sedang diproses), nxt (cadangan sisa list).'
      : 'List kosong: tidak ada yang dibalik.',
    line: 1,
    vars: { 'node dibalik': 0 },
  });
  while (cur !== null) {
    const nxt: number | null = next[cur] ?? null;
    f.push({
      state: snap(nxt, { [cur]: 'aktif' }),
      message: `Simpan nxt = ${nxt === null ? 'null' : vals[nxt]}. Wajib sekarang: begitu cur.next diubah, sisa list tidak terjangkau lagi (putus).`,
      line: 3,
      vars: { cur: vals[cur], nxt: nxt === null ? 'null' : vals[nxt] },
      question: {
        text: `Kenapa nxt disimpan SEBELUM cur.next diubah?`,
        options: ['Supaya sisa list tidak hilang', 'Supaya lebih cepat'],
        answer: 0,
        why: `cur.next adalah satu-satunya jalan ke node berikutnya. Setelah ditimpa dengan prev, tanpa nxt kita kehilangan ${nxt === null ? 'akhir list' : `node ${vals[nxt]} dan seluruh sisanya`}.`,
      },
    });
    next[cur] = prev;
    f.push({
      state: snap(nxt, { [cur]: 'banding' }),
      message: `Balik panah: ${vals[cur]}.next sekarang menunjuk ${prev === null ? 'null' : vals[prev]} (arah mundur).`,
      line: 4,
      vars: { cur: vals[cur] },
    });
    done.add(cur);
    prev = cur;
    cur = nxt;
    f.push({
      state: snap(undefined),
      message: `Geser: prev = ${vals[prev]}, cur = ${cur === null ? 'null' : vals[cur]}. Bagian yang sudah dibalik bertambah satu.`,
      line: 5,
      vars: { 'node dibalik': done.size },
    });
  }
  if (n)
    f.push({
      state: {
        nodes: nodes(
          vals,
          Object.fromEntries(vals.map((_, i) => [i, 'selesai'])) as Record<number, Status>,
        ),
        next: [...next],
        pointers: { head: prev },
      },
      message: `cur = null, selesai. prev (${vals[prev!]}) adalah head baru. Hanya ${n} node dikunjungi dan memori tambahan O(1).`,
      line: 6,
      vars: { head: vals[prev!] },
    });
  return f;
}

/** cycleAt = indeks tujuan panah dari node terakhir; -1 = tanpa siklus. */
export function floydFrames(vals: number[], cycleAt: number): ListFrame[] {
  const n = vals.length;
  const next: (number | null)[] = vals.map((_, i) =>
    i + 1 < n ? i + 1 : cycleAt >= 0 && cycleAt < n ? cycleAt : null,
  );
  const f: ListFrame[] = [];
  const step = (x: number | null) => (x === null ? null : (next[x] ?? null));
  const snap = (ptr: Record<string, number | null>, st: Record<number, Status> = {}): ListData => ({
    nodes: nodes(vals, st),
    next: [...next],
    pointers: ptr,
  });
  if (!n) return [{ state: snap({}), message: 'List kosong: tidak ada siklus.', vars: {} }];
  let slow: number | null = 0;
  let fast: number | null = 0;
  f.push({
    state: snap({ slow, fast }),
    message:
      cycleAt >= 0
        ? `Ada siklus: node terakhir menunjuk kembali ke ${vals[cycleAt]}. Tanpa memori tambahan, kita kirim dua pelari: slow 1 langkah, fast 2 langkah.`
        : 'Tidak ada siklus di list ini. Dua pelari: slow 1 langkah, fast 2 langkah.',
    line: 1,
    vars: { putaran: 0 },
  });
  let rounds = 0;
  let met = false;
  while (fast !== null && step(fast) !== null) {
    slow = step(slow);
    fast = step(step(fast));
    rounds++;
    met = slow === fast;
    f.push({
      state: snap({ slow, fast }, met ? { [slow!]: 'selesai' } : {}),
      message: met
        ? `Putaran ${rounds}: slow dan fast bertemu di node ${vals[slow!]}. Dalam siklus fast mendekati slow 1 langkah per putaran, jadi pasti bertemu: ada siklus.`
        : `Putaran ${rounds}: slow di ${vals[slow!]}, fast di ${fast === null ? 'null' : vals[fast]}. Belum bertemu.`,
      line: met ? 4 : 3,
      vars: { putaran: rounds, slow: vals[slow!], fast: fast === null ? 'null' : vals[fast] },
    });
    if (met) break;
    if (rounds > 4 * n + 4) break;
  }
  if (!met) {
    f.push({
      state: snap({ slow, fast: null }),
      message: 'fast mencapai ujung list (null): list berakhir, jadi tidak ada siklus.',
      line: 2,
      vars: { putaran: rounds, siklus: false },
    });
    return f;
  }
  let p: number | null = 0;
  let q: number | null = slow;
  f.push({
    state: snap({ p, q }, { [q!]: 'banding' }),
    message:
      'Cari awal siklus: taruh satu pelari di head, satu tetap di titik temu, lalu keduanya jalan 1 langkah. Jarak head ke awal siklus sama dengan jarak titik temu ke awal siklus (mod panjang siklus).',
    line: 6,
    vars: { putaran: rounds },
  });
  let guard = 0;
  while (p !== q && guard++ < 4 * n + 4) {
    p = step(p);
    q = step(q);
    f.push({
      state: snap({ p, q }),
      message: `p di ${vals[p!]}, q di ${vals[q!]}. ${p === q ? 'Bertemu!' : 'Belum bertemu.'}`,
      line: 7,
      vars: { p: vals[p!], q: vals[q!] },
    });
  }
  f.push({
    state: snap({ awal: p }, { [p!]: 'selesai' }),
    message: `Mereka bertemu di node ${vals[p!]}: itulah awal siklus. Total O(n) waktu, O(1) memori.`,
    line: 7,
    vars: { 'awal siklus': vals[p!] },
  });
  return f;
}
