/** Viz f3-01: pohon rekursi Maximum Subarray (divide & conquer) dan pangkat cepat. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import TreeView from './TreeView';
import TableView from './TableView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  DC_CODE,
  DC_MAXSUB_MAX,
  DC_POW_MAX_EXP,
  fastPowFrames,
  maxSubFrames,
  type DcMode,
} from '../../viz/algos/divideConquer';
import { parseNumberList } from '../../viz/helpers';
import { splitParts } from '../../viz/parse';
import './xviz.css';

const MODES: Record<DcMode, string> = { maxsub: 'Maximum Subarray', fastpow: 'Pangkat cepat' };

export default function DivideConquerViz({
  initialMode = 'maxsub',
  defaultDetailOpen = false,
}: {
  initialMode?: DcMode;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<DcMode>(initialMode);
  const [arr, setArr] = useState([-2, 1, -3, 4, -1, 2, 1, -5]);
  const [pw, setPw] = useState<[number, number]>([3, 13]);
  const frames = useMemo(
    () => (mode === 'maxsub' ? maxSubFrames(arr) : fastPowFrames(pw[0], pw[1])),
    [mode, arr, pw],
  );
  return (
    <div>
      <ModeSwitch label="Pilih contoh" modes={MODES} value={mode} onChange={setMode} />
      <Player
        key={mode}
        title={
          mode === 'maxsub'
            ? 'Pohon rekursi Maximum Subarray'
            : 'Pangkat cepat: eksponen dibelah dua'
        }
        summary={mode === 'maxsub' ? `[${arr.join(', ')}]` : `${pw[0]}^${pw[1]}`}
        frames={frames as never[]}
        render={(f: { state: unknown }) => {
          if (mode === 'fastpow') return <TableView data={f.state as never} />;
          const s = f.state as ReturnType<typeof maxSubFrames>[number]['state'];
          return (
            <div className="xv-wrap">
              <ArrayView data={s.arr} label="Array dan rentang yang dikerjakan" />
              <TreeView data={s.tree} />
            </div>
          );
        }}
        legend={['aktif', 'selesai', 'kandidat']}
        code={{ title: 'Kode Python', lines: DC_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          mode === 'maxsub' ? (
            <PresetForm
              key="m"
              label={`Angka (boleh negatif, maksimal ${DC_MAXSUB_MAX})`}
              initial={arr.join(', ')}
              presets={[
                { label: 'Semua negatif', text: '-3, -1, -4, -2' },
                { label: 'Semua positif', text: '1, 2, 3, 4' },
              ]}
              parse={(t) => parseNumberList(t, { max: DC_MAXSUB_MAX, min: 1 })}
              onApply={(v) => setArr(v)}
            />
          ) : (
            <PresetForm
              key="p"
              label={`Basis ; eksponen (basis 1 sampai 9, eksponen 0 sampai ${DC_POW_MAX_EXP})`}
              initial={`${pw[0]} ; ${pw[1]}`}
              presets={[
                { label: '2 pangkat 30', text: '2 ; 30' },
                { label: 'Eksponen 0', text: '5 ; 0' },
              ]}
              parse={(t) => {
                const p = splitParts(t, 2, '3 ; 13');
                if (!p.ok) return p;
                const [x, e] = p.value.map(Number) as [number, number];
                if (
                  !Number.isInteger(x) ||
                  !Number.isInteger(e) ||
                  x < 1 ||
                  x > 9 ||
                  e < 0 ||
                  e > DC_POW_MAX_EXP
                )
                  return {
                    ok: false,
                    error: `Basis 1 sampai 9 dan eksponen 0 sampai ${DC_POW_MAX_EXP}.`,
                  };
                return { ok: true, value: [x, e] as [number, number] };
              }}
              onApply={(v) => setPw(v)}
            />
          )
        }
      />
    </div>
  );
}
