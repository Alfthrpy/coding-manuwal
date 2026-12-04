/** Viz f1-07: monotonic stack untuk next greater element. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import StackView from './StackView';
import { monotonicStackFrames, MONOTONIC_STACK_CODE } from '../../viz/algos/monotonicStack';
import { parseNumberList } from '../../viz/helpers';
import './windowviz.css';

export type MonotonicStackVizProps = {
  initialNums?: number[];
  defaultDetailOpen?: boolean;
};

export default function MonotonicStackViz({
  initialNums = [2, 1, 2, 4, 3],
  defaultDetailOpen = false,
}: MonotonicStackVizProps) {
  const [nums, setNums] = useState(initialNums);
  const [draft, setDraft] = useState(initialNums.join(', '));
  const [error, setError] = useState('');

  const frames = useMemo(() => monotonicStackFrames(nums), [nums]);

  const submit = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const parsed = parseNumberList(draft, { max: 12, min: 1 });
    if (!parsed.ok) return setError(parsed.error);
    setError('');
    setNums(parsed.value);
  };

  const form = (
    <form className="vz-form" onSubmit={submit} noValidate>
      <label>
        Angka (dipisah koma, maksimal 12)
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'vz-ms-err' : undefined}
        />
      </label>
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id="vz-ms-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title="Monotonic stack"
      summary={`next greater dari [${nums.join(', ')}]`}
      frames={frames}
      render={(f) => (
        <div className="wv-mono">
          <div className="wv-mono-arrays">
            <p className="wv-label">nums</p>
            <ArrayView data={f.state.input} label="Array masukan" />
            <p className="wv-label">hasil (-1 = tidak ada yang lebih besar)</p>
            <ArrayView data={f.state.result} label="Array hasil next greater" />
          </div>
          <div className="wv-mono-stack">
            <p className="wv-label">stack</p>
            <StackView data={f.state.stack} />
          </div>
        </div>
      )}
      legend={['aktif', 'banding', 'selesai', 'buang']}
      code={{ title: 'Kode Python', lines: MONOTONIC_STACK_CODE }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
