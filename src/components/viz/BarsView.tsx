/** Batang vertikal: tinggi = nilai, warna = status. Dipakai viz sorting. */
import type { CSSProperties } from 'react';
import './xviz.css';
import type { BarsData } from '../../viz/types';
import { STATUS_WORD } from '../../viz/helpers';

export default function BarsView({ data, label }: { data: BarsData; label?: string }) {
  const { bars, pointers = {}, range, aux, auxLabel } = data;
  const n = bars.length;
  if (n === 0) return <p className="vz-empty">Array kosong</p>;
  const max = Math.max(1, ...bars.map((b) => b.v));
  const namesAt = (i: number) =>
    Object.entries(pointers)
      .filter(([, idx]) => idx === i)
      .map(([name]) => name);
  return (
    <div
      className="xv-bars"
      style={{ '--n': n } as CSSProperties}
      role="img"
      aria-label={
        label ??
        `Batang: ${bars.map((b) => b.v).join(', ')}${range ? `. Rentang kerja indeks ${range[0]} sampai ${range[1]}` : ''}`
      }
    >
      <div className="xv-bars-row">
        {bars.map((b, i) => {
          const inRange = range ? i >= range[0] && i <= range[1] : true;
          return (
            <div key={i} className="xv-bar-col" data-dim={!inRange}>
              <div className="xv-bar-track">
                <span className="xv-bar-val" aria-hidden="true">
                  {b.v}
                </span>
                <div
                  className="xv-bar"
                  data-status={b.status ?? 'none'}
                  style={{ '--h': b.v / max } as CSSProperties}
                  title={b.status ? `${b.v}, ${STATUS_WORD[b.status]}` : String(b.v)}
                />
              </div>
              <span className="xv-bar-ptr" aria-hidden="true">
                {namesAt(i).join(' ') || ' '}
              </span>
              <span className="vz-idx" aria-hidden="true">
                {i}
              </span>
            </div>
          );
        })}
      </div>
      <div className="vz-rangeline" aria-hidden="true">
        {range ? (
          <span
            className="vz-range"
            style={{ '--lo': range[0], '--len': range[1] - range[0] + 1 } as CSSProperties}
          />
        ) : null}
      </div>
      {aux ? (
        <div className="xv-aux" aria-hidden="true">
          <span className="xv-aux-label">{auxLabel ?? 'buffer'}</span>
          <div className="xv-aux-row">
            {aux.map((v, i) => (
              <span key={i} className="xv-aux-cell" data-empty={v === null}>
                {v ?? '·'}
              </span>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
