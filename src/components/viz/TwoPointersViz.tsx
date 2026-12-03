/** Viz acuan: two pointers pada array terurut. Salin pola ini untuk viz lain (docs/LESSON_TEMPLATE.mdx). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { twoPointersFrames, TWO_POINTERS_CODE } from '../../viz/algos/twoPointers';
import { parseInteger, parseNumberList } from '../../viz/helpers';

export type TwoPointersVizProps = {
  initialNums?: number[];
  initialTarget?: number;
  defaultDetailOpen?: boolean;
};

export default function TwoPointersViz({
  initialNums = [1, 3, 4, 6, 8, 11, 15],
  initialTarget = 10,
  defaultDetailOpen = false,
}: TwoPointersVizProps) {
  const [input, setInput] = useState({ nums: initialNums, target: initialTarget });
  const [numsText, setNumsText] = useState(initialNums.join(', '));
  const [targetText, setTargetText] = useState(String(initialTarget));
  const [error, setError] = useState('');

  const frames = useMemo(() => twoPointersFrames(input.nums, input.target), [input]);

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
          aria-describedby={error ? 'vz-tp-err' : undefined}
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
        <p id="vz-tp-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title="Two pointers"
      summary={`target ${input.target}`}
      frames={frames}
      render={(f) => <ArrayView data={f.state} />}
      legend={['banding', 'buang', 'selesai']}
      code={{ title: 'Kode Python', lines: TWO_POINTERS_CODE }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
