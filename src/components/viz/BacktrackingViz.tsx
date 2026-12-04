/** Viz f3-02: pohon keputusan backtracking (subsets atau permutasi) yang tumbuh dan mundur bertahap. */
import { useMemo, useState } from 'react';
import Player from './Player';
import TreeView from './TreeView';
import {
  backtrackingFrames,
  BACKTRACK_CODE,
  BACKTRACK_MAX,
  type BacktrackMode,
} from '../../viz/algos/backtracking';
import { parseNumberList } from '../../viz/helpers';

export type BacktrackingVizProps = {
  initialMode?: BacktrackMode;
  initialNums?: number[];
  defaultDetailOpen?: boolean;
};

const MODE_LABEL: Record<BacktrackMode, string> = { subsets: 'Subsets', permutations: 'Permutasi' };

export default function BacktrackingViz({
  initialMode = 'subsets',
  initialNums = [1, 2, 3],
  defaultDetailOpen = false,
}: BacktrackingVizProps) {
  const [input, setInput] = useState({ mode: initialMode, nums: initialNums });
  const [mode, setMode] = useState<BacktrackMode>(initialMode);
  const [numsText, setNumsText] = useState(initialNums.join(', '));
  const [error, setError] = useState('');

  const frames = useMemo(() => backtrackingFrames(input.nums, input.mode), [input]);

  const submit = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const max = BACKTRACK_MAX[mode];
    const nums = parseNumberList(numsText, { max, min: 1 });
    if (!nums.ok)
      return setError(
        nums.error.replace(/Maksimal \d+\./, `Maksimal ${max} untuk ${MODE_LABEL[mode]}.`),
      );
    const dup = nums.value.find((v, i) => nums.value.indexOf(v) !== i);
    if (dup !== undefined)
      return setError(`Angka ${dup} muncul dua kali. Pakai angka yang berbeda-beda.`);
    setError('');
    setInput({ mode, nums: nums.value });
  };

  const form = (
    <form className="vz-form" onSubmit={submit} noValidate>
      <div
        role="group"
        aria-label="Jenis pohon keputusan"
        style={{ display: 'flex', gap: 'var(--s-2)' }}
      >
        {(Object.keys(MODE_LABEL) as BacktrackMode[]).map((m) => (
          <button
            key={m}
            type="button"
            className="vz-btn"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
          >
            {MODE_LABEL[m]}
          </button>
        ))}
      </div>
      <label>
        Angka (berbeda-beda, maksimal {BACKTRACK_MAX[mode]} untuk {MODE_LABEL[mode]})
        <input
          type="text"
          inputMode="text"
          value={numsText}
          onChange={(e) => setNumsText(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'vz-bt-err' : undefined}
        />
      </label>
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id="vz-bt-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title={`Backtracking: ${MODE_LABEL[input.mode]}`}
      summary={`[${input.nums.join(', ')}]`}
      frames={frames}
      render={(f) => <TreeView data={f.state} />}
      legend={['aktif', 'kandidat', 'selesai']}
      code={{ title: 'Kode Python', lines: BACKTRACK_CODE[input.mode] }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
