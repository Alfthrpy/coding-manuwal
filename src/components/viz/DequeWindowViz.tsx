/** Viz f1-08: sliding window maximum dengan deque monotonik. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { PresetForm } from './PresetForm';
import { DEQUE_CODE, DEQUE_MAX, slidingMaxFrames } from '../../viz/algos/dequeWindow';
import { parseListAndInts } from '../../viz/parse';
import './xviz.css';

export default function DequeWindowViz({
  defaultDetailOpen = false,
}: {
  defaultDetailOpen?: boolean;
}) {
  const [inp, setInp] = useState({ a: [1, 3, -1, -3, 5, 3, 6, 7], k: 3 });
  const frames = useMemo(() => slidingMaxFrames(inp.a, inp.k), [inp]);
  return (
    <Player
      title="Sliding window maximum dengan deque"
      summary={`k = ${inp.k}`}
      frames={frames}
      render={(f) => (
        <div className="xv-wrap">
          <ArrayView data={f.state.seq} label="Array dan jendela" />
          <p className="xv-label">deque (nilai, menurun dari depan ke belakang)</p>
          {f.state.dq.cells.length ? (
            <ArrayView data={f.state.dq} label="Isi deque" />
          ) : (
            <p className="vz-empty">deque kosong</p>
          )}
          <p className="xv-chips">
            <span className="vz-dim">hasil</span>{' '}
            {f.state.out.length ? (
              f.state.out.map((v, i) => (
                <span key={i} className="xv-chip" data-hot="good">
                  {v}
                </span>
              ))
            ) : (
              <span className="vz-dim">belum ada</span>
            )}
          </p>
        </div>
      )}
      legend={['kandidat', 'banding', 'aktif', 'selesai']}
      code={{ title: 'Kode Python', lines: DEQUE_CODE }}
      defaultDetailOpen={defaultDetailOpen}
      inputSlot={
        <PresetForm
          label={`Angka (maksimal ${DEQUE_MAX}) ; k`}
          initial={`${inp.a.join(' ')} ; ${inp.k}`}
          presets={[
            { label: 'Menurun', text: '9 8 7 6 5 4 ; 3' },
            { label: 'Menaik', text: '1 2 3 4 5 6 ; 3' },
          ]}
          parse={(t) => {
            const p = parseListAndInts(t, 1, '1 3 -1 -3 5 3 6 7 ; 3', { max: DEQUE_MAX });
            if (!p.ok) return p;
            const k = p.value.rest[0]!;
            return k < 1 || k > p.value.list.length
              ? { ok: false, error: `k harus 1 sampai ${p.value.list.length}.` }
              : { ok: true, value: { a: p.value.list, k } };
          }}
          onApply={(v) => setInp(v)}
        />
      }
    />
  );
}
