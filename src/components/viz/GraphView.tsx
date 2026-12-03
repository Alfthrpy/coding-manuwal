/** Graph berbobot/tak berbobot: SVG preset untuk sisi, simpul HTML berposisi persen, jarak di bawah simpul. */
import type { GraphData } from '../../viz/types';
import { STATUS_WORD, midpoint } from '../../viz/helpers';

export default function GraphView({ data }: { data: GraphData }) {
  const { nodes, edges, ariaLabel } = data;
  const by = new Map(nodes.map((n) => [n.id, n]));
  if (nodes.length === 0) return <p className="vz-empty">Graph kosong</p>;
  return (
    <div
      className="vz-canvas vz-graph"
      role="img"
      aria-label={ariaLabel ?? `Graph dengan ${nodes.length} simpul dan ${edges.length} sisi`}
    >
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {edges.map((e) => {
          const p = by.get(e.a);
          const q = by.get(e.b);
          if (!p || !q) return null;
          return (
            <line
              key={`${e.a}-${e.b}`}
              className="vz-edge"
              data-mark={e.mark ?? 'none'}
              x1={p.x}
              y1={p.y}
              x2={q.x}
              y2={q.y}
            />
          );
        })}
      </svg>
      {edges.map((e) => {
        const p = by.get(e.a);
        const q = by.get(e.b);
        if (!p || !q || e.w === undefined) return null;
        const m = midpoint(p, q);
        return (
          <span
            key={`w-${e.a}-${e.b}`}
            className="vz-weight"
            data-mark={e.mark ?? 'none'}
            style={{ left: `${m.x}%`, top: `${m.y}%` }}
            aria-hidden="true"
          >
            {e.w}
          </span>
        );
      })}
      {nodes.map((n) => (
        <div
          key={n.id}
          className="vz-node"
          data-status={n.status ?? 'none'}
          style={{ left: `${n.x}%`, top: `${n.y}%` }}
          aria-label={`${n.label}${n.dist !== undefined ? `, jarak ${n.dist}` : ''}${n.status ? `, ${STATUS_WORD[n.status]}` : ''}`}
        >
          <span aria-hidden="true">{n.label}</span>
          {n.dist !== undefined ? (
            <span className="vz-dist" aria-hidden="true">
              {n.dist}
            </span>
          ) : null}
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
