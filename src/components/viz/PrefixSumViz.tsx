/** Viz f1-05: prefix sum 1D, 2D (inklusi-eksklusi), dan Subarray Sum Equals K (prefix + hash map). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import GridView from './GridView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  PREFIX_CODE,
  PREFIX_MAX,
  prefix1dFrames,
  prefix2dFrames,
  subkFrames,
  type PrefixMode,
} from '../../viz/algos/prefixSum';
import { parseNumberList } from '../../viz/helpers';
import { parseListAndInts, splitParts } from '../../viz/parse';
import './xviz.css';

const MODES: Record<PrefixMode, string> = {
  '1d': 'Prefix sum 1D',
  '2d': 'Prefix sum 2D',
  subk: 'Subarray Sum = K',
};

export default function PrefixSumViz({
  initialMode = '1d',
  defaultDetailOpen = false,
}: {
  initialMode?: PrefixMode;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<PrefixMode>(initialMode);
  const [one, setOne] = useState({ nums: [3, 1, 4, 1, 5, 9, 2, 6], l: 2, r: 5 });
  const [two, setTwo] = useState<{ m: number[][]; q: [number, number, number, number] }>({
    m: [
      [3, 0, 1, 4],
      [5, 6, 3, 2],
      [1, 2, 0, 1],
    ],
    q: [1, 1, 2, 3],
  });
  const [sk, setSk] = useState({ nums: [3, 4, 7, 2, -3, 1, 4, 2], k: 7 });
  const frames = useMemo(
    () =>
      mode === '1d'
        ? prefix1dFrames(one.nums, one.l, one.r)
        : mode === '2d'
          ? prefix2dFrames(two.m, two.q)
          : subkFrames(sk.nums, sk.k),
    [mode, one, two, sk],
  );

  const form =
    mode === '1d' ? (
      <PresetForm
        key="1"
        label={`Angka (maksimal ${PREFIX_MAX}) ; l, r (indeks, 0 dihitung dari kiri)`}
        initial={`${one.nums.join(' ')} ; ${one.l} ${one.r}`}
        parse={(t) => {
          const p = parseListAndInts(t, 2, '3 1 4 1 5 9 2 6 ; 2 5', { max: PREFIX_MAX });
          if (!p.ok) return p;
          const [l, r] = p.value.rest as [number, number];
          if (l < 0 || r >= p.value.list.length || l > r)
            return { ok: false, error: `Syarat: 0 <= l <= r < ${p.value.list.length}.` };
          return { ok: true, value: { nums: p.value.list, l, r } };
        }}
        onApply={(v) => setOne(v)}
      />
    ) : mode === '2d' ? (
      <PresetForm
        key="2"
        label="Matrix (baris dipisah /, maksimal 4×5) ; r1 c1 r2 c2"
        initial={`${two.m.map((r) => r.join(' ')).join(' / ')} ; ${two.q.join(' ')}`}
        parse={(t) => {
          const p = splitParts(t, 2, '1 2 3 / 4 5 6 ; 0 0 1 1');
          if (!p.ok) return p;
          const rows = p.value[0]!.split('/').map((r) => parseNumberList(r, { max: 5, min: 1 }));
          const bad = rows.find((r) => !r.ok);
          if (bad && !bad.ok) return bad;
          const m = rows.map((r) => (r.ok ? r.value : []));
          if (m.length > 4 || m.some((r) => r.length !== m[0]!.length))
            return { ok: false, error: 'Matrix maksimal 4 baris dan semua baris sama panjang.' };
          const q = parseNumberList(p.value[1]!, { max: 4, min: 4 });
          if (!q.ok)
            return { ok: false, error: 'Setelah titik koma isi empat bilangan: r1 c1 r2 c2.' };
          const [r1, c1, r2, c2] = q.value as [number, number, number, number];
          if (r1 < 0 || c1 < 0 || r2 >= m.length || c2 >= m[0]!.length || r1 > r2 || c1 > c2)
            return {
              ok: false,
              error: `Syarat: 0 <= r1 <= r2 < ${m.length} dan 0 <= c1 <= c2 < ${m[0]!.length}.`,
            };
          return {
            ok: true,
            value: { m, q: [r1, c1, r2, c2] as [number, number, number, number] },
          };
        }}
        onApply={(v) => setTwo(v)}
      />
    ) : (
      <PresetForm
        key="k"
        label={`Angka (boleh negatif, maksimal ${PREFIX_MAX}) ; k`}
        initial={`${sk.nums.join(' ')} ; ${sk.k}`}
        presets={[
          { label: 'Dengan nol', text: '1 -1 0 ; 0' },
          { label: 'Semua sama', text: '1 1 1 ; 2' },
        ]}
        parse={(t) => {
          const p = parseListAndInts(t, 1, '3 4 7 2 -3 1 4 2 ; 7', { max: PREFIX_MAX });
          return p.ok ? { ok: true, value: { nums: p.value.list, k: p.value.rest[0]! } } : p;
        }}
        onApply={(v) => setSk(v)}
      />
    );

  return (
    <div>
      <ModeSwitch label="Pilih bentuk" modes={MODES} value={mode} onChange={setMode} />
      <Player
        key={mode}
        title={MODES[mode]}
        frames={frames as never[]}
        render={(fr: { state: unknown }) => {
          if (mode === '1d') {
            const s = fr.state as ReturnType<typeof prefix1dFrames>[number]['state'];
            return (
              <div className="xv-wrap">
                <p className="xv-label">a (data)</p>
                <ArrayView data={s.a} label="Array a" />
                <p className="xv-label">P (prefix sum, P[i] = jumlah i elemen pertama)</p>
                <ArrayView data={s.p} label="Array P" />
                {s.eq ? (
                  <p className="xv-eq">
                    <strong>{s.eq}</strong>
                  </p>
                ) : null}
              </div>
            );
          }
          if (mode === '2d') {
            const s = fr.state as ReturnType<typeof prefix2dFrames>[number]['state'];
            return (
              <div className="xv-row">
                <div className="xv-fixed">
                  <p className="xv-label">a</p>
                  <GridView data={s.a} label="Matrix a" />
                </div>
                <div className="xv-fixed">
                  <p className="xv-label">P (ada baris dan kolom nol ekstra)</p>
                  <GridView data={s.p} label="Matrix P" />
                </div>
              </div>
            );
          }
          const s = fr.state as ReturnType<typeof subkFrames>[number]['state'];
          return (
            <div className="xv-wrap">
              <ArrayView data={s} />
              <div className="xv-chips" role="group" aria-label="Map: prefix ke jumlah kemunculan">
                <span className="vz-dim">map prefix:jumlah</span>
                {s.counts.map(([p, c]) => (
                  <span key={p} className="xv-chip" data-hot={s.need === p ? 'good' : undefined}>
                    {p}: {c}×
                  </span>
                ))}
                {s.need !== null ? <span className="vz-dim">mencari {s.need}</span> : null}
              </div>
            </div>
          );
        }}
        legend={['aktif', 'banding', 'selesai']}
        code={{ title: 'Kode Python', lines: PREFIX_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={form}
      />
    </div>
  );
}
