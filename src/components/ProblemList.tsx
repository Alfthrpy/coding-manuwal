import { toggleProblem } from '../lib/progress';
import {
  countDone,
  difficultyLabel,
  isSafeUrl,
  openLabel,
  platformName,
  platformShort,
  sortProblems,
  summaryText,
  type ProblemItem,
} from '../lib/problems';
import { useProgress } from '../lib/useProgress';
import '../styles/lesson.css';

interface Props {
  problems: ProblemItem[];
}

/** Daftar latihan dari frontmatter: urut Easy ke Hard, centang tersimpan di browser. */
export default function ProblemList({ problems }: Props) {
  const { data } = useProgress();
  const sorted = sortProblems(problems);
  const done = countDone(sorted, data.problems);
  // Bila semua tautan belum dicek, satu catatan cukup (bukan lencana di tiap baris).
  const allUnverified = sorted.length > 0 && sorted.every((p) => p.verified === false);

  return (
    <section className="pl" aria-label="Latihan">
      <p className="pl-summary" role="status">
        {summaryText(done, sorted.length)}
      </p>
      {allUnverified ? (
        <p className="pl-note pl-batch">
          Tautan soal belum dicek otomatis. Kalau ada yang tidak terbuka, lewati dulu.
        </p>
      ) : null}
      <ul className="pl-list">
        {sorted.map((p) => {
          const checked = p.url in data.problems;
          return (
            <li key={p.url} className="pl-row" data-done={checked || undefined}>
              <label className="pl-check">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleProblem(p.url)}
                  aria-label={`Sudah mengerjakan ${p.title}`}
                />
                <span className="pl-box" aria-hidden="true" />
              </label>
              <div className="pl-main">
                <span className="pl-title">
                  <abbr className="pl-plat" title={platformName[p.platform]}>
                    {platformShort[p.platform]}
                  </abbr>
                  {p.title}
                </span>
                {p.note ? <span className="pl-note">{p.note}</span> : null}
                {p.verified === false && !allUnverified ? (
                  <span className="pl-unverified" title="Tautan belum dicek otomatis">
                    tautan belum dicek
                  </span>
                ) : null}
              </div>
              <span className={`pl-diff pl-${p.difficulty}`}>{difficultyLabel[p.difficulty]}</span>
              {isSafeUrl(p.url) ? (
                <a
                  className="pl-open"
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={openLabel(p)}
                >
                  Buka
                </a>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
