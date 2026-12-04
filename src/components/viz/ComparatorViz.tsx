/** Viz f2-02: pembanding kustom (Largest Number) dan coordinate compression. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  COMPARATOR_CODE,
  COMPARATOR_MAX,
  comparatorFrames,
  type ComparatorMode,
} from '../../viz/algos/comparator';
import { parseNumberList } from '../../viz/helpers';
import './xviz.css';

const MODES: Record<ComparatorMode, string> = {
  largest: 'Largest Number',
  compress: 'Coordinate compression',
};
const DEFAULT: Record<ComparatorMode, number[]> = {
  largest: [3, 30, 34, 5, 9],
  compress: [100, 5, 100, 42, 5, 1000],
};

export default function ComparatorViz({
  defaultDetailOpen = false,
}: {
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<ComparatorMode>('largest');
  const [nums, setNums] = useState(DEFAULT.largest);
  const frames = useMemo(() => comparatorFrames(mode, nums), [mode, nums]);
  const pick = (m: ComparatorMode) => {
    setMode(m);
    setNums(DEFAULT[m]);
  };
  return (
    <div>
      <ModeSwitch label="Pilih contoh" modes={MODES} value={mode} onChange={pick} />
      <Player
        key={mode}
        title={
          mode === 'largest' ? 'Pembanding a+b lawan b+a' : 'Nilai besar menjadi peringkat kecil'
        }
        summary={`[${nums.join(', ')}]`}
        frames={frames}
        render={(f) => (
          <div className="xv-wrap">
            <p className="xv-label">
              {f.state.note && mode === 'compress'
                ? f.state.note.startsWith('hasil')
                  ? 'array asli → peringkat'
                  : f.state.note
                : mode === 'largest'
                  ? 'token'
                  : 'array'}
            </p>
            <ArrayView data={f.state.a} />
            {f.state.b ? (
              <>
                <p className="xv-label">nilai unik terurut (indeks = peringkat)</p>
                <ArrayView data={f.state.b} />
              </>
            ) : null}
            {f.state.note && (mode === 'largest' || f.state.note.startsWith('hasil')) ? (
              <p className="xv-eq">
                <strong>{mode === 'largest' ? `hasil: ${f.state.note}` : f.state.note}</strong>
              </p>
            ) : null}
          </div>
        )}
        legend={['banding', 'aktif', 'selesai']}
        code={{ title: 'Kode Python', lines: COMPARATOR_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            key={mode}
            label={`Bilangan bulat tak negatif (maksimal ${COMPARATOR_MAX})`}
            initial={nums.join(', ')}
            presets={
              mode === 'largest'
                ? [
                    { label: 'Semua nol', text: '0, 0' },
                    { label: '10 dan 2', text: '10, 2' },
                  ]
                : [{ label: 'Semua sama', text: '7, 7, 7' }]
            }
            parse={(t) => {
              const r = parseNumberList(t, { max: COMPARATOR_MAX, min: 1 });
              return r.ok && r.value.some((v) => v < 0)
                ? { ok: false, error: 'Pakai bilangan tak negatif.' }
                : r;
            }}
            onApply={(v) => setNums(v)}
          />
        }
      />
    </div>
  );
}
