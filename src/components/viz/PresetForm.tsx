/** Form input generik untuk viz: kolom teks tervalidasi + tombol contoh. Dipakai di slot Detail. */
import { useId, useState } from 'react';
import './xviz.css';
import type { Parsed } from '../../viz/helpers';

export type Preset = { label: string; text: string };

export function PresetForm<T>({
  label,
  initial,
  presets = [],
  parse,
  onApply,
}: {
  label: string;
  initial: string;
  presets?: Preset[];
  parse: (text: string) => Parsed<T>;
  onApply: (value: T, text: string) => void;
}) {
  const uid = useId();
  const [text, setText] = useState(initial);
  const [error, setError] = useState('');
  const apply = (t: string) => {
    const r = parse(t);
    if (!r.ok) return setError(r.error);
    setError('');
    onApply(r.value, t);
  };
  return (
    <form
      className="vz-form"
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        apply(text);
      }}
    >
      <label>
        {label}
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${uid}-err` : undefined}
        />
      </label>
      {presets.length ? (
        <div className="xv-presets" role="group" aria-label="Contoh input">
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              className="vz-btn"
              onClick={() => {
                setText(p.text);
                apply(p.text);
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
      ) : null}
      <button type="submit" className="vz-btn vz-btn-primary">
        Jalankan
      </button>
      {error ? (
        <p id={`${uid}-err`} className="vz-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
}

/** Pilihan mode (beberapa konsep dalam satu lesson). */
export function ModeSwitch<M extends string>({
  label,
  modes,
  value,
  onChange,
}: {
  label: string;
  modes: Record<M, string>;
  value: M;
  onChange: (m: M) => void;
}) {
  return (
    <div className="xv-modes" role="group" aria-label={label}>
      {(Object.keys(modes) as M[]).map((m) => (
        <button
          key={m}
          type="button"
          className="vz-btn"
          aria-pressed={value === m}
          onClick={() => onChange(m)}
        >
          {modes[m]}
        </button>
      ))}
    </div>
  );
}
