/** Viz f1-04: sliding window variabel (substring terpanjang tanpa karakter berulang). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { slidingWindowFrames, SLIDING_WINDOW_CODE } from '../../viz/algos/slidingWindow';
import './windowviz.css';

export type SlidingWindowVizProps = {
  initialText?: string;
  defaultDetailOpen?: boolean;
};

const MAX_LEN = 20;

export default function SlidingWindowViz({
  initialText = 'abcabcbb',
  defaultDetailOpen = false,
}: SlidingWindowVizProps) {
  const [text, setText] = useState(initialText);
  const [draft, setDraft] = useState(initialText);
  const [error, setError] = useState('');

  const frames = useMemo(() => slidingWindowFrames(text), [text]);

  const submit = (e: { preventDefault(): void }) => {
    e.preventDefault();
    const value = draft.trim();
    if (value.length === 0) return setError('Isi minimal satu karakter.');
    if (value.length > MAX_LEN)
      return setError(`Terlalu panjang (${value.length}). Maksimal ${MAX_LEN} karakter.`);
    if (!/^[a-z]+$/.test(value))
      return setError('Pakai huruf kecil a sampai z saja, tanpa spasi atau angka.');
    setError('');
    setText(value);
  };

  const form = (
    <form className="vz-form" onSubmit={submit} noValidate>
      <label>
        String (huruf kecil, maksimal {MAX_LEN} karakter)
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'vz-sw-err' : undefined}
        />
      </label>
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id="vz-sw-err" className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );

  return (
    <Player
      title="Sliding window"
      summary={`s = "${text}"`}
      frames={frames}
      render={(f) => (
        <div className="wv-wrap">
          <ArrayView data={f.state} label={`String ${text}, ${text.length} karakter`} />
          <div
            className="wv-freq"
            role="group"
            aria-label="Isi window: karakter dan jumlah kemunculannya"
          >
            <span className="wv-freq-title">count</span>
            {f.state.freq.length === 0 ? (
              <span className="wv-freq-empty">kosong</span>
            ) : (
              f.state.freq.map(([ch, c]) => (
                <span key={ch} className="wv-chip" data-dup={c > 1}>
                  {ch}: {c}
                  {c > 1 ? <span className="wv-chip-note"> (ulang)</span> : null}
                </span>
              ))
            )}
          </div>
        </div>
      )}
      legend={['kandidat', 'banding', 'buang', 'selesai']}
      code={{ title: 'Kode Python', lines: SLIDING_WINDOW_CODE }}
      inputSlot={form}
      defaultDetailOpen={defaultDetailOpen}
    />
  );
}
