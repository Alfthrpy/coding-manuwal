/** Viz f0-05: call stack faktorial. Pola sama dengan TwoPointersViz (Player + StackView). */
import { useMemo, useState } from 'react';
import Player from './Player';
import StackView from './StackView';
import { CALL_STACK_CODE, callStackFrames } from '../../viz/algos/callStack';
import { parseInteger } from '../../viz/helpers';

export type CallStackVizProps = { initialN?: number; defaultDetailOpen?: boolean };

export default function CallStackViz({
  initialN = 4,
  defaultDetailOpen = false,
}: CallStackVizProps) {
  const [n, setN] = useState(initialN);
  const [text, setText] = useState(String(initialN));
  const [error, setError] = useState('');
  const frames = useMemo(() => callStackFrames(n), [n]);

  const submit = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const v = parseInteger(text, 'n');
    if (!v.ok) return setError(v.error);
    if (v.value < 0 || v.value > 8)
      return setError('Pilih n antara 0 dan 8 supaya stack tetap terbaca.');
    setError('');
    setN(v.value);
  };

  const form = (
    <form className="vz-form" onSubmit={submit} noValidate>
      <label>
        n (0 sampai 8)
        <input
          type="text"
          inputMode="numeric"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'vz-cs-err' : undefined}
        />
      </label>
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id="vz-cs-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title="Call stack faktorial"
      summary={`fact(${n})`}
      frames={frames}
      render={(f) => <StackView data={f.state} />}
      legend={['aktif', 'banding', 'selesai']}
      code={{ title: 'Kode Python', lines: CALL_STACK_CODE }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
