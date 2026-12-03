/** Tree: SVG untuk sisi, simpul HTML berposisi persen (koordinat dari preset atau layoutBinaryTree). */
import type { CSSProperties } from 'react';
import type { TreeData } from '../../viz/types';
import { STATUS_WORD } from '../../viz/helpers';

export default function TreeView({ data }: { data: TreeData }) {
  const { nodes, edges, ariaLabel } = data;
  const by = new Map(nodes.map((n) => [n.id, n]));
  if (nodes.length === 0) return <p className="vz-empty">Pohon kosong</p>;
  return (
    <div
      className="vz-canvas vz-tree"
      role="img"
      aria-label={ariaLabel ?? `Pohon dengan ${nodes.length} simpul`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map(([a, b]) => {
          const p = by.get(a);
          const q = by.get(b);
          if (!p || !q) return null;
          return <line key={`${a}-${b}`} className="vz-edge" x1={p.x} y1={p.y} x2={q.x} y2={q.y} />;
        })}
      </svg>
      {nodes.map((n) => (
        <div
          key={n.id}
          className="vz-node"
          data-status={n.status ?? 'none'}
          style={{ left: `${n.x}%`, top: `${n.y}%` } as CSSProperties}
          aria-label={`${n.label}${n.status ? `, ${STATUS_WORD[n.status]}` : ''}${n.order ? `, kunjungan ke-${n.order}` : ''}`}
        >
          <span aria-hidden="true">{n.label}</span>
          {n.order ? (
            <span className="vz-order" aria-hidden="true">
              {n.order}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}
