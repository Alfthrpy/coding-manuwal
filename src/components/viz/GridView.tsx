/** Grid 2D (BFS/DFS di matriks). Koordinat di tepi, status sama dengan view lain. */
import type { CSSProperties } from 'react';
import type { GridData } from '../../viz/types';
import { STATUS_WORD } from '../../viz/helpers';

export default function GridView({ data, label }: { data: GridData; label?: string }) {
  const rows = data.cells.length;
  const cols = data.cells[0]?.length ?? 0;
  if (rows === 0 || cols === 0) return <p className="vz-empty">Grid kosong</p>;
  return (
    <div
      className="vz-grid"
      style={{ '--cols': cols } as CSSProperties}
      role="table"
      aria-label={label ?? `Grid ${rows} baris, ${cols} kolom`}
    >
      <div className="vz-grid-row" role="row">
        <span className="vz-corner" aria-hidden="true" />
        {Array.from({ length: cols }, (_, c) => (
          <span key={c} className="vz-axis" role="columnheader">
            {c}
          </span>
        ))}
      </div>
      {data.cells.map((row, r) => (
        <div key={r} className="vz-grid-row" role="row">
          <span className="vz-axis" role="rowheader">
            {r}
          </span>
          {row.map((c, k) => (
            <div
              key={k}
              role="cell"
              className="vz-cell"
              data-status={c.wall ? 'wall' : (c.status ?? 'none')}
              aria-label={`baris ${r}, kolom ${k}${c.wall ? ', dinding' : ''}${c.v !== undefined ? `, ${c.v}` : ''}${c.status ? `, ${STATUS_WORD[c.status]}` : ''}`}
            >
              <span aria-hidden="true">{c.v ?? ''}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
