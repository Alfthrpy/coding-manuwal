/** Viz f3-03: N-Queens dengan backtracking dan pruning. */
import { useMemo, useState } from 'react';
import Player from './Player';
import GridView from './GridView';
import { ModeSwitch } from './PresetForm';
import { QUEENS_CODE, queensFrames } from '../../viz/algos/nQueens';
import './xviz.css';

const SIZES = { '4': 'n = 4', '5': 'n = 5', '6': 'n = 6' } as const;

export default function NQueensViz({ defaultDetailOpen = false }: { defaultDetailOpen?: boolean }) {
  const [size, setSize] = useState<keyof typeof SIZES>('4');
  const n = Number(size);
  const frames = useMemo(() => queensFrames(n), [n]);
  return (
    <div>
      <ModeSwitch label="Ukuran papan" modes={SIZES} value={size} onChange={setSize} />
      <Player
        key={size}
        title="N-Queens: pasang, cek, mundur"
        summary={`papan ${n}×${n}`}
        frames={frames}
        render={(f) => (
          <div className="xv-wrap">
            <GridView data={f.state} label={`Papan ${n} kali ${n}`} />
            <p className="xv-counter">
              <span>
                percobaan: <b>{String(f.vars?.percobaan ?? 0)}</b>
              </span>
              <span>
                dipangkas: <b>{String(f.vars?.dipangkas ?? 0)}</b>
              </span>
              <span>
                tanpa pruning: <b>{n ** n}</b>
              </span>
            </p>
          </div>
        )}
        legend={['aktif', 'banding', 'buang', 'selesai']}
        code={{ title: 'Kode Python', lines: QUEENS_CODE }}
        defaultDetailOpen={defaultDetailOpen}
      />
    </div>
  );
}
