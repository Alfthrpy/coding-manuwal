/** Viz f2-01: insertion, merge, dan quick sort sebagai batang; menghitung perbandingan nyata. */
import { useMemo, useState } from 'react';
import Player from './Player';
import BarsView from './BarsView';
import { ModeSwitch, PresetForm } from './PresetForm';
import { SORT_CODE, SORT_MAX, sortFrames, type SortMode } from '../../viz/algos/sorting';
import { parseNumberList } from '../../viz/helpers';
import './xviz.css';

const MODES: Record<SortMode, string> = { insertion: 'Insertion', merge: 'Merge', quick: 'Quick' };
const TITLE: Record<SortMode, string> = {
  insertion: 'Insertion sort: sisipkan ke bagian kiri yang terurut',
  merge: 'Merge sort: bagi, urutkan, gabung',
  quick: 'Quick sort: partisi di sekitar pivot',
};

export default function SortingViz({
  initialMode = 'merge',
  initialNums = [6, 3, 8, 2, 7, 1, 5, 4],
  defaultDetailOpen = false,
}: {
  initialMode?: SortMode;
  initialNums?: number[];
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<SortMode>(initialMode);
  const [nums, setNums] = useState(initialNums);
  const frames = useMemo(() => sortFrames(nums, mode), [nums, mode]);
  const cmp = frames[frames.length - 1]?.vars?.perbandingan;

  return (
    <div>
      <ModeSwitch label="Pilih algoritma" modes={MODES} value={mode} onChange={setMode} />
      <Player
        title={TITLE[mode]}
        summary={`a = [${nums.join(', ')}]`}
        frames={frames}
        render={(f) => (
          <div className="xv-wrap">
            <BarsView data={f.state} />
            <p className="xv-counter">
              <span>
                perbandingan: <b>{String(f.vars?.perbandingan ?? 0)}</b>
              </span>
              {f.vars?.geseran !== undefined ? (
                <span>
                  geseran: <b>{String(f.vars.geseran)}</b>
                </span>
              ) : null}
            </p>
          </div>
        )}
        legend={['kandidat', 'banding', 'aktif', 'selesai']}
        code={{ title: `Pseudokode ${MODES[mode]}`, lines: SORT_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            label={`Angka positif (maksimal ${SORT_MAX}), dipisah koma`}
            initial={nums.join(', ')}
            presets={[
              { label: 'Acak', text: '6, 3, 8, 2, 7, 1, 5, 4' },
              { label: 'Sudah terurut', text: '1, 2, 3, 4, 5, 6, 7, 8' },
              { label: 'Terbalik', text: '8, 7, 6, 5, 4, 3, 2, 1' },
              { label: 'Banyak duplikat', text: '3, 1, 3, 2, 1, 3, 2, 1' },
            ]}
            parse={(t) => parseNumberList(t, { max: SORT_MAX, min: 1 })}
            onApply={(v) => setNums(v.map((x) => Math.max(1, Math.abs(x))))}
          />
        }
      />
      <p className="xv-label">
        Coba ketiganya pada input <strong>Terbalik</strong> dan <strong>Sudah terurut</strong>, lalu
        bandingkan angka perbandingan di akhir{typeof cmp === 'number' ? ` (sekarang: ${cmp})` : ''}
        .
      </p>
    </div>
  );
}
