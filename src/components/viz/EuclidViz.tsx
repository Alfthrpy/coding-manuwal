/** Viz f0-06: algoritma Euclid sebagai tabel yang bertambah satu baris per langkah. */
import { useMemo, useState } from 'react';
import Player from './Player';
import TableView from './TableView';
import { PresetForm } from './PresetForm';
import { EUCLID_CODE, euclidFrames } from '../../viz/algos/euclid';
import './xviz.css';

export default function EuclidViz({
  initial = [48, 18],
  defaultDetailOpen = false,
}: {
  initial?: [number, number];
  defaultDetailOpen?: boolean;
}) {
  const [ab, setAb] = useState<[number, number]>(initial);
  const frames = useMemo(() => euclidFrames(ab[0], ab[1]), [ab]);
  return (
    <Player
      title="Algoritma Euclid: gcd"
      summary={`gcd(${ab[0]}, ${ab[1]})`}
      frames={frames}
      render={(f) => <TableView data={f.state} />}
      legend={['aktif', 'selesai']}
      code={{ title: 'Kode Python', lines: EUCLID_CODE }}
      defaultDetailOpen={defaultDetailOpen}
      inputSlot={
        <PresetForm
          label="Dua bilangan bulat positif (maksimal 999.999), dipisah koma"
          initial={ab.join(', ')}
          presets={[
            { label: '48, 18', text: '48, 18' },
            { label: 'Fibonacci (terburuk)', text: '144, 89' },
            { label: 'Saling prima', text: '35, 64' },
          ]}
          parse={(t) => {
            const p = t.split(/[\s,;]+/).filter(Boolean);
            if (p.length !== 2 || p.some((x) => !/^\d+$/.test(x)))
              return { ok: false, error: 'Isi tepat dua bilangan bulat positif, mis. 48, 18.' };
            const [a, b] = p.map(Number) as [number, number];
            if (a < 1 || b < 1 || a > 999_999 || b > 999_999)
              return { ok: false, error: 'Pakai bilangan 1 sampai 999.999.' };
            return { ok: true, value: [a, b] as [number, number] };
          }}
          onApply={(v) => setAb(v)}
        />
      }
    />
  );
}
