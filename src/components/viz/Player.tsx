/**
 * Player generik untuk semua visualizer: menerima `frames` + `render(frame)`.
 * Ringkas bawaan: area visual, tiga kontrol (mundur, putar/jeda, maju), satu kalimat penjelasan.
 * Tombol "Detail" membuka legenda, scrubber, kecepatan, "Tebak dulu", variabel, kode, dan slot input.
 * Acuan: docs/DESIGN.md §6.6 dan §6.11. Tidak pernah autoplay.
 */
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import type { Frame, Status } from '../../viz/types';
import {
  SPEEDS,
  STATUS_WORD,
  changedVars,
  clamp,
  formatVar,
  keyTarget,
  tween,
} from '../../viz/helpers';
import './viz.css';

export type PlayerProps<S> = {
  title: string;
  /** ringkasan input, mono redup di bawah judul */
  summary?: string;
  frames: Frame<S>[];
  render: (frame: Frame<S>, ctx: { index: number; prev: Frame<S> | undefined }) => ReactNode;
  /** status yang dipakai viz ini; tampil sebagai legenda kecil di Detail */
  legend?: Status[];
  /** kode yang barisnya disorot sesuai `frame.line` */
  code?: { title: string; lines: readonly string[] };
  /** form input viz (tampil di Detail) */
  inputSlot?: ReactNode;
  /** mulai dengan Detail terbuka (hanya untuk demo) */
  defaultDetailOpen?: boolean;
};

const LEGEND_TEXT: Record<Status, string> = {
  aktif: 'baru berubah',
  banding: 'sedang dicek',
  buang: 'dibuang',
  selesai: 'jawaban',
  kandidat: 'masih mungkin',
};

const prefersReducedMotion = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function Icon({ d }: { d: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
      className="vz-icon"
    >
      {d}
    </svg>
  );
}

const ICONS = {
  first: (
    <>
      <path d="M6 5v14" />
      <path d="M19 6l-9 6 9 6z" fill="currentColor" />
    </>
  ),
  prev: <path d="M17 6l-9 6 9 6z" fill="currentColor" />,
  next: <path d="M7 6l9 6-9 6z" fill="currentColor" />,
  last: (
    <>
      <path d="M18 5v14" />
      <path d="M5 6l9 6-9 6z" fill="currentColor" />
    </>
  ),
  play: <path d="M8 5l11 7-11 7z" fill="currentColor" />,
  pause: (
    <>
      <path d="M8 5v14M16 5v14" strokeWidth="3" />
    </>
  ),
};

/** Nilai variabel yang bergulir (tween dengan easing) saat berubah. */
function VarValue({ value }: { value: unknown }) {
  const [shown, setShown] = useState<unknown>(value);
  const shownRef = useRef<unknown>(value);
  useEffect(() => {
    if (
      typeof value !== 'number' ||
      typeof shownRef.current !== 'number' ||
      prefersReducedMotion()
    ) {
      shownRef.current = value;
      setShown(value);
      return;
    }
    const from = shownRef.current;
    const t0 = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = (now - t0) / 360;
      const v = tween(from, value, t);
      shownRef.current = v;
      setShown(v);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return <>{formatVar(shown)}</>;
}

export default function Player<S>({
  title,
  summary,
  frames,
  render,
  legend,
  code,
  inputSlot,
  defaultDetailOpen = false,
}: PlayerProps<S>) {
  const uid = useId();
  const detailId = `${uid}-detail`;
  const last = Math.max(0, frames.length - 1);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [detail, setDetail] = useState(defaultDetailOpen);
  const [guess, setGuess] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>({});

  // Input baru -> mulai dari awal.
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
    setAnswers({});
  }, [frames]);

  const i = clamp(index, 0, last);
  const frame = frames[i];
  const prev = i > 0 ? frames[i - 1] : undefined;
  const question = frame?.question;
  const answered = answers[i];
  const blocked = guess && question !== undefined && answered === undefined;

  const go = useCallback((n: number) => setIndex(clamp(n, 0, last)), [last]);

  // Pemutaran: berhenti di akhir dan di pertanyaan yang belum dijawab.
  useEffect(() => {
    if (!playing) return;
    if (i >= last || blocked) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setIndex((x) => Math.min(x + 1, last)), SPEEDS[speed]!.ms);
    return () => window.clearTimeout(id);
  }, [playing, i, last, blocked, speed]);

  const togglePlay = useCallback(() => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (i >= last) setIndex(0);
    setPlaying(true);
  }, [playing, i, last]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const t = e.target as HTMLElement;
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === ' ' || e.key === 'Spacebar') {
      if (t.tagName === 'BUTTON' || t.tagName === 'A') return;
      e.preventDefault();
      togglePlay();
      return;
    }
    const target = keyTarget(e.key, i, frames.length);
    if (target !== null) {
      e.preventDefault();
      setPlaying(false);
      go(target);
    }
  };

  const changed = useMemo(() => changedVars(prev?.vars, frame?.vars), [prev, frame]);

  if (!frame) return null;

  const atStart = i === 0;
  const atEnd = i === last;

  return (
    <div
      className="vz"
      role="group"
      aria-roledescription="visualisasi"
      aria-label={title}
      tabIndex={0}
      onKeyDown={onKeyDown}
    >
      <div className="vz-head">
        <div className="vz-title">
          <strong>{title}</strong>
          {summary ? <span className="vz-summary">{summary}</span> : null}
        </div>
        <button
          type="button"
          className="vz-btn vz-btn-text"
          aria-expanded={detail}
          aria-controls={detailId}
          onClick={() => setDetail((d) => !d)}
        >
          Detail
          <svg
            viewBox="0 0 12 12"
            width="12"
            height="12"
            aria-hidden="true"
            className="vz-caret"
            data-open={detail}
          >
            <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" />
          </svg>
        </button>
      </div>

      <div className="vz-stage">{render(frame, { index: i, prev })}</div>

      <p className="vz-msg" aria-live="polite" aria-atomic="true">
        <span className="vz-step">
          {i + 1}/{frames.length}
        </span>
        <span key={i} className="vz-msg-text">
          {frame.message}
        </span>
      </p>

      {guess && question ? (
        <div className="vz-guess" role="group" aria-label="Tebak dulu">
          <p className="vz-guess-q">
            <strong>Tebak dulu:</strong> {question.text}
          </p>
          <div className="vz-guess-opts">
            {question.options.map((o, k) => (
              <button
                type="button"
                key={k}
                className="vz-btn vz-opt"
                aria-pressed={answered === k}
                disabled={answered !== undefined}
                onClick={() => setAnswers((a) => ({ ...a, [i]: k }))}
              >
                {o}
              </button>
            ))}
          </div>
          {answered !== undefined ? (
            <p className="vz-guess-fb" data-ok={answered === question.answer} role="status">
              <strong>{answered === question.answer ? 'Tepat.' : 'Belum tepat.'}</strong>{' '}
              {question.why}
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="vz-ctrl">
        <button
          type="button"
          className="vz-btn vz-icon-btn"
          aria-label="Langkah sebelumnya"
          disabled={atStart}
          onClick={() => {
            setPlaying(false);
            go(i - 1);
          }}
        >
          <Icon d={ICONS.prev} />
        </button>
        <button
          type="button"
          className="vz-btn vz-icon-btn vz-play"
          aria-label={playing ? 'Jeda' : atEnd ? 'Putar ulang' : 'Putar'}
          onClick={togglePlay}
        >
          <Icon d={playing ? ICONS.pause : ICONS.play} />
        </button>
        <button
          type="button"
          className="vz-btn vz-icon-btn"
          aria-label="Langkah berikutnya"
          disabled={atEnd}
          onClick={() => {
            setPlaying(false);
            go(i + 1);
          }}
        >
          <Icon d={ICONS.next} />
        </button>
      </div>

      {detail ? (
        <div className="vz-detail" id={detailId}>
          <div className="vz-row">
            <button
              type="button"
              className="vz-btn vz-icon-btn"
              aria-label="Ke langkah pertama"
              disabled={atStart}
              onClick={() => {
                setPlaying(false);
                go(0);
              }}
            >
              <Icon d={ICONS.first} />
            </button>
            <label className="vz-scrub">
              <span className="vz-sr">Posisi langkah</span>
              <input
                type="range"
                min={0}
                max={last}
                value={i}
                aria-valuetext={`Langkah ${i + 1} dari ${frames.length}`}
                onChange={(e) => {
                  setPlaying(false);
                  go(Number(e.target.value));
                }}
              />
            </label>
            <button
              type="button"
              className="vz-btn vz-icon-btn"
              aria-label="Ke langkah terakhir"
              disabled={atEnd}
              onClick={() => {
                setPlaying(false);
                go(last);
              }}
            >
              <Icon d={ICONS.last} />
            </button>
          </div>

          <div className="vz-row vz-row-wrap">
            <div className="vz-seg" role="group" aria-label="Kecepatan">
              {SPEEDS.map((s, k) => (
                <button
                  type="button"
                  key={s.label}
                  className="vz-btn vz-seg-btn"
                  aria-pressed={speed === k}
                  onClick={() => setSpeed(k)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              className="vz-btn vz-btn-text"
              role="switch"
              aria-checked={guess}
              onClick={() => setGuess((g) => !g)}
            >
              Tebak dulu: {guess ? 'nyala' : 'mati'}
            </button>
          </div>

          {legend && legend.length ? (
            <ul className="vz-legend" aria-label="Arti tanda">
              {legend.map((s) => (
                <li key={s}>
                  <span className="vz-cell vz-swatch" data-status={s} aria-hidden="true" />
                  {LEGEND_TEXT[s]}
                  <span className="vz-sr"> ({STATUS_WORD[s]})</span>
                </li>
              ))}
            </ul>
          ) : null}

          {frame.vars ? (
            <table className="vz-vars">
              <caption>Variabel</caption>
              <tbody>
                {Object.entries(frame.vars).map(([k, v]) => (
                  <tr key={k} data-changed={changed.includes(k)}>
                    <th scope="row">{k}</th>
                    <td>
                      <VarValue value={v} />
                      {changed.includes(k) ? (
                        <span className="vz-dot" aria-label="berubah" role="img">
                          {' '}
                          •
                        </span>
                      ) : null}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : null}

          {code ? (
            <div className="vz-code">
              <div className="vz-code-title">
                {code.title}
                {frame.line ? <span className="vz-dim"> · baris {frame.line}</span> : null}
              </div>
              <pre>
                {code.lines.map((l, k) => (
                  <span key={k} className="vz-line" data-on={frame.line === k + 1}>
                    <span className="vz-ln">{k + 1}</span>
                    {l}
                    {'\n'}
                  </span>
                ))}
              </pre>
            </div>
          ) : null}

          {inputSlot}

          <p className="vz-hint">
            Fokus di visualizer: ← → pindah langkah, Spasi putar atau jeda, Home dan End ke awal
            atau akhir.
          </p>
        </div>
      ) : null}
    </div>
  );
}
