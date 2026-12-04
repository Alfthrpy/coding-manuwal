/** Kuis kecil f0-01: pilih kompleksitas. Data di src/viz/algos/bigO.ts (QUIZ). Tanpa penyimpanan. */
import { useId, useState } from 'react';
import { QUIZ } from '../../viz/algos/bigO';
import './viz.css';
import './bigo.css';

export default function BigOQuiz() {
  const [picked, setPicked] = useState<Record<string, number>>({});
  const uid = useId();
  const answered = Object.keys(picked).length;
  const correct = QUIZ.filter((q) => picked[q.id] === q.answer).length;

  return (
    <section className="vz" aria-label="Kuis kompleksitas">
      <div className="vz-head">
        <div className="vz-title">
          <strong>Kuis kompleksitas</strong>
          <span className="vz-summary">
            {answered}/{QUIZ.length} dijawab
          </span>
        </div>
        {answered > 0 ? (
          <button type="button" className="vz-btn vz-btn-text" onClick={() => setPicked({})}>
            Ulangi
          </button>
        ) : null}
      </div>
      {QUIZ.map((q, i) => {
        const sel = picked[q.id];
        const done = sel !== undefined;
        return (
          <div className="bigo-q" key={q.id}>
            <p className="bigo-q-prompt">
              <strong>{i + 1}.</strong> {q.prompt}
            </p>
            {q.code ? (
              <pre className="bigo-q-code" tabIndex={0}>
                <code>{q.code}</code>
              </pre>
            ) : null}
            <div
              className="vz-guess-opts"
              role="group"
              aria-label={`Pilihan jawaban nomor ${i + 1}`}
            >
              {q.options.map((o, k) => (
                <button
                  type="button"
                  key={`${uid}-${q.id}-${k}`}
                  className="vz-btn vz-opt"
                  aria-pressed={sel === k}
                  disabled={done}
                  onClick={() => setPicked((p) => ({ ...p, [q.id]: k }))}
                >
                  {o}
                </button>
              ))}
            </div>
            {done ? (
              <p className="bigo-q-fb" data-ok={sel === q.answer} aria-live="polite">
                <strong>
                  {sel === q.answer ? 'Tepat.' : `Belum tepat. Jawabannya ${q.options[q.answer]}.`}
                </strong>{' '}
                {q.why}
              </p>
            ) : null}
          </div>
        );
      })}
      {answered === QUIZ.length ? (
        <p className="bigo-score" aria-live="polite">
          Skor: {correct} dari {QUIZ.length}.
        </p>
      ) : null}
    </section>
  );
}
