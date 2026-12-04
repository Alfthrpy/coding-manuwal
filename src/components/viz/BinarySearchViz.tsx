/** Viz f2-03: binary search (lower_bound) dengan lo / mid / hi yang menyempit. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { binarySearchFrames, BINARY_SEARCH_CODE } from '../../viz/algos/binarySearch';
import { parseInteger, parseNumberList } from '../../viz/helpers';

export type BinarySearchVizProps = {
  initialNums?: number[];
  initialTarget?: number;
  defaultDetailOpen?: boolean;
};

export default function BinarySearchViz({
  initialNums = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23],
  initialTarget = 11,
  defaultDetailOpen = false,
}: BinarySearchVizProps) {
  const [input, setInput] = useState({ nums: initialNums, target: initialTarget });
  const [numsText, setNumsText] = useState(initialNums.join(', '));
  const [targetText, setTargetText] = useState(String(initialTarget));
  const [error, setError] = useState('');

  const frames = useMemo(() => binarySearchFrames(input.nums, input.target), [input]);

  const submit = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const nums = parseNumberList(numsText, { max: 20, sorted: true });
    if (!nums.ok) return setError(nums.error);
    const target = parseInteger(targetText, 'Target');
    if (!target.ok) return setError(target.error);
    setError('');
    setInput({ nums: nums.value, target: target.value });
  };

  const form = (
    <form className="vz-form" onSubmit={submit} noValidate>
      <label>
        Angka (terurut naik, dipisah koma, maksimal 20)
        <input
          type="text"
          inputMode="text"
          value={numsText}
          onChange={(e) => setNumsText(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'vz-bs-err' : undefined}
        />
      </label>
      <label>
        Target
        <input
          type="text"
          inputMode="numeric"
          value={targetText}
          onChange={(e) => setTargetText(e.target.value)}
        />
      </label>
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id="vz-bs-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title="Binary search"
      summary={`target ${input.target}`}
      frames={frames}
      render={(f) => (
        <ArrayView data={f.state} label={`Array terurut berisi ${input.nums.length} angka`} />
      )}
      legend={['banding', 'buang', 'selesai']}
      code={{ title: 'Kode Python', lines: BINARY_SEARCH_CODE }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
