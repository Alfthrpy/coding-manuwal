/** Viz f1-01: rotasi array (3x reverse), rotasi matrix 90° (transpose + balik baris), spiral (empat batas). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import GridView from './GridView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  AM_MATRIX_MAX,
  AM_ROTATE_MAX,
  MATRIX_CODE,
  ROTATE_CODE,
  SPIRAL_CODE,
  matrixFrames,
  rotateFrames,
  spiralFrames,
} from '../../viz/algos/arrayMatrix';
import { parseInteger } from '../../viz/helpers';
import { parseListAndInts, splitParts } from '../../viz/parse';
import './xviz.css';

type Mode = 'rotate' | 'matrix' | 'spiral';
const MODES: Record<Mode, string> = {
  rotate: 'Rotasi array',
  matrix: 'Rotasi matrix 90°',
  spiral: 'Spiral order',
};

export default function ArrayMatrixViz({
  initialMode = 'rotate',
  defaultDetailOpen = false,
}: {
  initialMode?: Mode;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [rot, setRot] = useState<{ nums: number[]; k: number }>({
    nums: [1, 2, 3, 4, 5, 6, 7],
    k: 3,
  });
  const [n, setN] = useState(3);
  const [dim, setDim] = useState<[number, number]>([3, 4]);
  const frames = useMemo(() => {
    if (mode === 'rotate') return rotateFrames(rot.nums, rot.k);
    if (mode === 'matrix') return matrixFrames(n);
    return spiralFrames(dim[0], dim[1]);
  }, [mode, rot, n, dim]);

  const form =
    mode === 'rotate' ? (
      <PresetForm
        key="rot"
        label={`Angka (maksimal ${AM_ROTATE_MAX}) ; k, mis. 1 2 3 4 5 6 7 ; 3`}
        initial={`${rot.nums.join(' ')} ; ${rot.k}`}
        presets={[
          { label: 'k > n', text: '1 2 3 4 5 ; 7' },
          { label: 'k = 1', text: '1 2 3 4 5 6 ; 1' },
        ]}
        parse={(t) =>
          parseListAndInts(t, 1, '1 2 3 4 5 6 7 ; 3', {
            max: AM_ROTATE_MAX,
            minValue: 0,
            maxValue: 99,
          })
        }
        onApply={(v) => setRot({ nums: v.list, k: v.rest[0]! })}
      />
    ) : mode === 'matrix' ? (
      <PresetForm
        key="mat"
        label={`Ukuran n (2 sampai ${AM_MATRIX_MAX})`}
        initial={String(n)}
        parse={(t) => {
          const r = parseInteger(t, 'n');
          return !r.ok
            ? r
            : r.value < 2 || r.value > AM_MATRIX_MAX
              ? { ok: false, error: `n harus 2 sampai ${AM_MATRIX_MAX}.` }
              : r;
        }}
        onApply={(v) => setN(v)}
      />
    ) : (
      <PresetForm
        key="spi"
        label="Baris ; kolom (masing-masing 1 sampai 6), mis. 3 ; 4"
        initial={`${dim[0]} ; ${dim[1]}`}
        presets={[
          { label: '1 baris', text: '1 ; 5' },
          { label: 'Satu kolom', text: '5 ; 1' },
          { label: 'Persegi', text: '4 ; 4' },
        ]}
        parse={(t) => {
          const p = splitParts(t, 2, '3 ; 4');
          if (!p.ok) return p;
          const a = Number(p.value[0]);
          const b = Number(p.value[1]);
          if (![a, b].every((x) => Number.isInteger(x) && x >= 1 && x <= 6))
            return { ok: false, error: 'Baris dan kolom harus bilangan bulat 1 sampai 6.' };
          return { ok: true, value: [a, b] as [number, number] };
        }}
        onApply={(v) => setDim(v)}
      />
    );

  return (
    <div>
      <ModeSwitch label="Pilih teknik" modes={MODES} value={mode} onChange={setMode} />
      <Player
        key={mode}
        title={MODES[mode]}
        summary={
          mode === 'rotate'
            ? `k = ${rot.k}`
            : mode === 'matrix'
              ? `${n}×${n}`
              : `${dim[0]}×${dim[1]}`
        }
        frames={frames as never[]}
        render={(f: { state: unknown }) =>
          mode === 'rotate' ? (
            <ArrayView data={f.state as never} />
          ) : (
            <div className="xv-wrap">
              <GridView data={f.state as never} />
              {mode === 'spiral' ? (
                <p className="xv-chips">
                  urutan: {(f.state as { order: number[] }).order.join(', ') || '-'}
                </p>
              ) : null}
            </div>
          )
        }
        legend={
          mode === 'rotate'
            ? ['banding', 'kandidat', 'selesai']
            : mode === 'matrix'
              ? ['banding', 'selesai']
              : ['aktif', 'selesai']
        }
        code={{
          title: 'Kode Python',
          lines: mode === 'rotate' ? ROTATE_CODE : mode === 'matrix' ? MATRIX_CODE : SPIRAL_CODE,
        }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={form}
      />
    </div>
  );
}
