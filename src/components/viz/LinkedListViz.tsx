/** Viz f1-09: membalik linked list (prev/cur/nxt) dan deteksi siklus Floyd. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ListView from './ListView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  LIST_CODE,
  LIST_MAX,
  floydFrames,
  reverseFrames,
  type ListMode,
} from '../../viz/algos/linkedList';
import { parseListAndInts } from '../../viz/parse';
import { parseNumberList } from '../../viz/helpers';
import './xviz.css';

const MODES: Record<ListMode, string> = { reverse: 'Balik list', floyd: 'Siklus (Floyd)' };

export default function LinkedListViz({
  initialMode = 'reverse',
  defaultDetailOpen = false,
}: {
  initialMode?: ListMode;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<ListMode>(initialMode);
  const [vals, setVals] = useState([1, 2, 3, 4, 5]);
  const [fl, setFl] = useState<{ vals: number[]; at: number }>({
    vals: [10, 20, 30, 40, 50, 60],
    at: 2,
  });
  const frames = useMemo(
    () => (mode === 'reverse' ? reverseFrames(vals) : floydFrames(fl.vals, fl.at)),
    [mode, vals, fl],
  );
  return (
    <div>
      <ModeSwitch label="Pilih teknik" modes={MODES} value={mode} onChange={setMode} />
      <Player
        key={mode}
        title={mode === 'reverse' ? 'Membalik linked list' : 'Mendeteksi siklus dengan dua pelari'}
        summary={
          mode === 'reverse'
            ? vals.join(' → ')
            : `siklus ke ${fl.at >= 0 ? fl.vals[fl.at] : 'tidak ada'}`
        }
        frames={frames}
        render={(f) => <ListView data={f.state} />}
        legend={['aktif', 'banding', 'selesai']}
        code={{ title: 'Kode Python', lines: LIST_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          mode === 'reverse' ? (
            <PresetForm
              key="r"
              label={`Isi node (maksimal ${LIST_MAX})`}
              initial={vals.join(' ')}
              presets={[
                { label: 'Satu node', text: '7' },
                { label: 'Dua node', text: '1 2' },
              ]}
              parse={(t) => parseNumberList(t, { max: LIST_MAX, min: 1 })}
              onApply={(v) => setVals(v)}
            />
          ) : (
            <PresetForm
              key="f"
              label={`Isi node (maksimal ${LIST_MAX}) ; indeks tujuan siklus (-1 = tanpa siklus)`}
              initial={`${fl.vals.join(' ')} ; ${fl.at}`}
              presets={[
                { label: 'Tanpa siklus', text: '10 20 30 40 ; -1' },
                { label: 'Siklus ke head', text: '10 20 30 40 ; 0' },
                { label: 'Ekor menunjuk diri sendiri', text: '10 20 30 ; 2' },
              ]}
              parse={(t) => {
                const p = parseListAndInts(t, 1, '10 20 30 40 50 60 ; 2', { max: LIST_MAX });
                if (!p.ok) return p;
                const at = p.value.rest[0]!;
                return at < -1 || at >= p.value.list.length
                  ? {
                      ok: false,
                      error: `Indeks siklus harus -1 sampai ${p.value.list.length - 1}.`,
                    }
                  : { ok: true, value: { vals: p.value.list, at } };
              }}
              onApply={(v) => setFl(v)}
            />
          )
        }
      />
    </div>
  );
}
