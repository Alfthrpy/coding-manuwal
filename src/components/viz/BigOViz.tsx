/**
 * Viz f0-01: grafik pertumbuhan fungsi + kalkulator estimasi waktu dari constraint.
 * Logika di src/viz/algos/bigO.ts. Bukan viz bertahap, jadi tidak memakai Player.
 */
import { useId, useMemo, useState } from 'react';
import {
  GROWTH,
  SPEED,
  curvePoints,
  estimateSeconds,
  formatCount,
  formatDuration,
  maxN,
  nFromSlider,
  verdict,
  type Lang,
  type Verdict,
} from '../../viz/algos/bigO';
import './viz.css';
import './bigo.css';

const W = 640;
const H = 320;
const M = { left: 48, right: 92, top: 14, bottom: 38 };
const PW = W - M.left - M.right;
const PH = H - M.top - M.bottom;

/** 1234567 -> "1.234.567" (tanpa Intl supaya sama di server dan klien). */
const withDots = (n: number): string => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

const VERDICT_TEXT: Record<Verdict, string> = {
  aman: '✓ aman',
  mepet: '~ mepet',
  lambat: '✗ terlalu lambat',
};

function GrowthChart() {
  const [xMax, setXMax] = useState(20);
  const id = useId();
  const yMax = xMax * xMax;

  const sx = (x: number) => M.left + ((x - 1) / (xMax - 1)) * PW;
  const sy = (y: number) => M.top + PH - (y / yMax) * PH;

  const curves = useMemo(
    () => GROWTH.map((g) => ({ g, ...curvePoints(g, xMax, yMax) })),
    [xMax, yMax],
  );

  // Label di ujung kanan, digeser supaya tidak bertumpuk (minimal 14px).
  const labels = useMemo(() => {
    const raw = curves
      .map((c) => {
        const last = c.points[c.points.length - 1]!;
        return { id: c.g.id, text: c.g.label, y: sy(last.y), exits: c.exitsAt !== null };
      })
      .sort((a, b) => a.y - b.y);
    for (let i = 1; i < raw.length; i++) {
      if (raw[i]!.y - raw[i - 1]!.y < 14) raw[i]!.y = raw[i - 1]!.y + 14;
    }
    return raw;
  }, [curves]);

  const xTicks = [1, ...[5, 10, 15, 20, 25, 30].filter((t) => t < xMax && t > 1)];
  if (xMax > 1) xTicks.push(xMax);
  const yTicks = [0, yMax / 2, yMax];

  const exp = curves.find((c) => c.g.id === 'exp');
  const summary = `Grafik jumlah operasi untuk n dari 1 sampai ${xMax}. O(1) datar, O(log n) hampir datar, O(n) lurus, O(n log n) sedikit melengkung, O(n²) naik curam sampai ${yMax}, dan O(2ⁿ) keluar dari grafik di n sekitar ${exp?.exitsAt ? Math.round(exp.exitsAt) : xMax}.`;

  return (
    <div className="vz-stage" style={{ display: 'grid', gap: 'var(--s-3)' }}>
      <svg className="bigo-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-labelledby={`${id}-t`}>
        <title id={`${id}-t`}>{summary}</title>
        {yTicks.map((t) => (
          <g key={t}>
            <line className="bigo-grid" x1={M.left} x2={M.left + PW} y1={sy(t)} y2={sy(t)} />
            <text className="bigo-tick" x={M.left - 6} y={sy(t) + 4} textAnchor="end">
              {formatCount(t)}
            </text>
          </g>
        ))}
        {xTicks.map((t) => (
          <text key={t} className="bigo-tick" x={sx(t)} y={M.top + PH + 16} textAnchor="middle">
            {t}
          </text>
        ))}
        <line className="bigo-axis" x1={M.left} x2={M.left + PW} y1={M.top + PH} y2={M.top + PH} />
        <line className="bigo-axis" x1={M.left} x2={M.left} y1={M.top} y2={M.top + PH} />
        <text className="bigo-axis-title" x={M.left + PW / 2} y={H - 4} textAnchor="middle">
          n (ukuran input)
        </text>
        <text className="bigo-axis-title" x={M.left} y={10} textAnchor="start">
          jumlah operasi
        </text>
        {curves.map((c) => (
          <polyline
            key={c.g.id}
            className="bigo-curve"
            data-id={c.g.id}
            points={c.points.map((p) => `${sx(p.x).toFixed(1)},${sy(p.y).toFixed(1)}`).join(' ')}
          />
        ))}
        {labels.map((l) => (
          <text key={l.id} className="bigo-label" x={M.left + PW + 8} y={l.y + 4}>
            {l.text}
            {l.exits ? <tspan className="bigo-label-note"> ↑</tspan> : null}
          </text>
        ))}
      </svg>
      <label className="bigo-field">
        Rentang n pada grafik
        <output>n = 1 sampai {xMax}</output>
        <input
          type="range"
          min={5}
          max={30}
          step={1}
          value={xMax}
          onChange={(e) => setXMax(Number(e.target.value))}
        />
      </label>
      <p className="bigo-note">
        Tanda ↑ berarti kurva keluar dari grafik. O(2ⁿ) sudah meledak ketika n baru belasan.
      </p>
    </div>
  );
}

function Estimator() {
  const [pos, setPos] = useState(50);
  const [lang, setLang] = useState<Lang>('python');
  const [limit, setLimit] = useState(1);
  const n = nFromSlider(pos);
  const budget = SPEED[lang] * limit;

  const rows = GROWTH.map((g) => {
    const ops = g.ops(n);
    const sec = estimateSeconds(ops, lang);
    return { g, ops, sec, v: verdict(sec, limit), nMax: maxN(g, budget) };
  });

  return (
    <div className="bigo-controls">
      <label className="bigo-field">
        Ukuran input n<output>n = {withDots(n)}</output>
        <input
          type="range"
          min={0}
          max={90}
          step={1}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-valuetext={`n sama dengan ${withDots(n)}`}
        />
      </label>
      <div className="bigo-row">
        <div className="bigo-group" role="group" aria-label="Bahasa">
          Bahasa:
          {(['python', 'typescript'] as const).map((l) => (
            <button
              key={l}
              type="button"
              className="vz-btn"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
            >
              {l === 'python' ? 'Python (~10⁷/detik)' : 'TypeScript (~10⁸/detik)'}
            </button>
          ))}
        </div>
        <div className="bigo-group" role="group" aria-label="Batas waktu">
          Batas waktu:
          {[1, 2].map((s) => (
            <button
              key={s}
              type="button"
              className="vz-btn"
              aria-pressed={limit === s}
              onClick={() => setLimit(s)}
            >
              {s} detik
            </button>
          ))}
        </div>
      </div>
      <div className="bigo-table-wrap" tabIndex={0} role="region" aria-label="Tabel estimasi waktu">
        <table className="bigo-table">
          <caption className="vz-sr">
            Estimasi waktu untuk n = {withDots(n)} di {lang === 'python' ? 'Python' : 'TypeScript'},
            batas {limit} detik
          </caption>
          <thead>
            <tr>
              <th scope="col">Kompleksitas</th>
              <th scope="col">Operasi</th>
              <th scope="col">Estimasi waktu</th>
              <th scope="col">Hasil</th>
              <th scope="col">n maksimum</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.g.id}>
                <th scope="row">{r.g.label}</th>
                <td className="mono">{formatCount(r.ops)}</td>
                <td>{formatDuration(r.sec)}</td>
                <td>
                  <span className="bigo-verdict" data-v={r.v}>
                    {VERDICT_TEXT[r.v]}
                  </span>
                </td>
                <td className="mono">{r.nMax === null ? 'tanpa batas' : withDots(r.nMax)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="bigo-note">
        Angka ini estimasi kasar: 1 operasi = 1 langkah sederhana (satu perbandingan atau
        penjumlahan), tanpa konstanta tersembunyi. Kolom "n maksimum" adalah n terbesar yang masih
        muat di dalam {formatCount(budget)} operasi.
      </p>
    </div>
  );
}

export default function BigOViz() {
  return (
    <div className="vz" role="group" aria-label="Grafik pertumbuhan dan kalkulator estimasi waktu">
      <div className="vz-head">
        <div className="vz-title">
          <strong>Big-O</strong>
          <span className="vz-summary">bentuk kurva dan estimasi waktu</span>
        </div>
      </div>
      <GrowthChart />
      <Estimator />
    </div>
  );
}
