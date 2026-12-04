/** Viz f0-03: sort() bawaan JS mengurutkan sebagai teks; bandingkan dengan pembanding numerik. */
import { useMemo, useState } from 'react';
import Player from './Player';
import BarsView from './BarsView';
import { ModeSwitch, PresetForm } from './PresetForm';
import { LEX_CODE, LEX_MAX, lexFrames, type LexMode } from '../../viz/algos/lexSort';
import { parseNumberList } from '../../viz/helpers';
import './xviz.css';

const MODES: Record<LexMode, string> = {
  default: 'arr.sort()',
  numeric: 'arr.sort((a, b) => a - b)',
};

export default function LexSortViz({
  initialNums = [10, 9, 2, 1, 100],
  defaultDetailOpen = false,
}: {
  initialNums?: number[];
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<LexMode>('default');
  const [nums, setNums] = useState(initialNums);
  const frames = useMemo(() => lexFrames(nums, mode), [nums, mode]);
  return (
    <div>
      <ModeSwitch label="Pembanding" modes={MODES} value={mode} onChange={setMode} />
      <Player
        title={`Urutkan ${MODES[mode]}`}
        summary={`[${nums.join(', ')}]`}
        frames={frames}
        render={(f) => <BarsView data={f.state} />}
        legend={['banding', 'selesai', 'buang']}
        code={{ title: 'Kode TypeScript', lines: LEX_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            label={`Angka positif (maksimal ${LEX_MAX})`}
            initial={nums.join(', ')}
            presets={[
              { label: '10, 9, 2, 1, 100', text: '10, 9, 2, 1, 100' },
              { label: 'Satu digit', text: '5, 3, 8, 1, 9' },
              { label: 'Kembar awalan', text: '30, 3, 34, 5, 9' },
            ]}
            parse={(t) => parseNumberList(t, { max: LEX_MAX, min: 1 })}
            onApply={(v) => setNums(v.map((x) => Math.max(1, Math.abs(x))))}
          />
        }
      />
    </div>
  );
}
