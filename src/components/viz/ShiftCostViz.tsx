/** Viz f0-02: kenapa list.pop(0) lambat dan deque.popleft() cepat (menghitung elemen yang benar-benar bergerak). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { ModeSwitch, PresetForm } from './PresetForm';
import { SHIFT_CODE, SHIFT_MAX, shiftFrames, type ShiftMode } from '../../viz/algos/shiftCost';
import { parseInteger } from '../../viz/helpers';
import './xviz.css';

const MODES: Record<ShiftMode, string> = {
  pop0: 'list.pop(0)',
  popEnd: 'list.pop()',
  deque: 'deque.popleft()',
};

export default function ShiftCostViz({
  initialN = 8,
  defaultDetailOpen = false,
}: {
  initialN?: number;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<ShiftMode>('pop0');
  const [n, setN] = useState(initialN);
  const frames = useMemo(() => shiftFrames(n, mode), [n, mode]);
  return (
    <div>
      <ModeSwitch label="Operasi yang dicoba" modes={MODES} value={mode} onChange={setMode} />
      <Player
        title={`Menghapus elemen depan: ${MODES[mode]}`}
        summary={`n = ${n}`}
        frames={frames}
        render={(f) => (
          <div className="xv-wrap">
            <ArrayView data={f.state} label={`Isi memori berurutan, ${n} slot`} />
            <p className="xv-counter">
              <span>
                elemen dipindah: <b>{String(f.vars?.['elemen dipindah'] ?? 0)}</b>
              </span>
            </p>
          </div>
        )}
        legend={['aktif', 'banding', 'buang']}
        code={{ title: 'Yang terjadi', lines: SHIFT_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            label={`Panjang list n (2 sampai ${SHIFT_MAX})`}
            initial={String(n)}
            parse={(t) => {
              const r = parseInteger(t, 'n');
              if (!r.ok) return r;
              if (r.value < 2 || r.value > SHIFT_MAX)
                return { ok: false, error: `n harus 2 sampai ${SHIFT_MAX}.` };
              return r;
            }}
            onApply={(v) => setN(v)}
          />
        }
      />
    </div>
  );
}
