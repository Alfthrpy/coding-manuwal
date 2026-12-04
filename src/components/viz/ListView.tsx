/** Linked list: node berpanah, pointer di atas node, panah non-adjacent melengkung di bawah. Semua SVG agar skala rapi. */
import './xviz.css';
import type { ListData } from '../../viz/types';
import { STATUS_WORD } from '../../viz/helpers';

const P = 56; // jarak antar node
const W = 38; // lebar node
const H = 36; // tinggi node
const TOP = 52; // y atas baris node (ruang untuk pointer)

export default function ListView({ data }: { data: ListData }) {
  const { nodes, next, pointers, ariaLabel } = data;
  const n = nodes.length;
  const cx = (i: number) => i * P + P / 2;
  const placed = Object.entries(pointers).map(([name, idx]) => ({
    name,
    i: idx === null ? n : idx,
  }));
  // pointer pada node yang sama ditumpuk ke atas
  const level = new Map<number, number>();
  const chips = placed.map((p) => {
    const l = level.get(p.i) ?? 0;
    level.set(p.i, l + 1);
    return { ...p, l };
  });
  const maxL = Math.max(0, ...chips.map((c) => c.l));
  const top = TOP + maxL * 18;
  const cy = top + H / 2;
  const height = top + H + 62;

  const arrows = nodes.map((_, i) => {
    const j = next[i];
    const target = j === null || j === undefined ? n : j;
    return { i, j: target };
  });

  const desc = nodes
    .map(
      (nd, i) =>
        `${nd.v}${next[i] === null || next[i] === undefined ? ' menuju null' : ` menuju ${nodes[next[i]!]?.v ?? 'null'}`}`,
    )
    .join('; ');

  return (
    <div className="xv-list-wrap">
      <svg
        className="xv-list"
        viewBox={`0 0 ${(n + 1) * P} ${height}`}
        role="img"
        aria-label={ariaLabel ?? `Linked list: ${desc}`}
      >
        <defs>
          <marker
            id="xv-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0L10 5L0 10z" className="xv-arrowhead" />
          </marker>
        </defs>
        {arrows.map(({ i, j }) => {
          if (j === i + 1) {
            return (
              <line
                key={`a${i}`}
                className="xv-link"
                x1={cx(i) + W / 2}
                y1={cy - 6}
                x2={cx(j) - (j === n ? 14 : W / 2) - 2}
                y2={cy - 6}
                markerEnd="url(#xv-arrow)"
              />
            );
          }
          if (j === i - 1) {
            return (
              <line
                key={`a${i}`}
                className="xv-link"
                x1={cx(i) - W / 2}
                y1={cy + 6}
                x2={cx(j) + W / 2 + 2}
                y2={cy + 6}
                markerEnd="url(#xv-arrow)"
              />
            );
          }
          if (j === i) {
            const y1 = top + H;
            return (
              <path
                key={`a${i}`}
                className="xv-link"
                d={`M ${cx(i) - 8} ${y1} C ${cx(i) - 26} ${y1 + 34}, ${cx(i) + 26} ${y1 + 34}, ${cx(i) + 8} ${y1 + 2}`}
                fill="none"
                markerEnd="url(#xv-arrow)"
              />
            );
          }
          // lengkung di bawah baris node
          const x1 = cx(i);
          const x2 = j === n ? cx(j) : cx(j);
          const y0 = top + H;
          const drop = 22 + Math.min(Math.abs(j - i), 5) * 8;
          return (
            <path
              key={`a${i}`}
              className="xv-link"
              d={`M ${x1} ${y0} C ${x1} ${y0 + drop}, ${x2} ${y0 + drop}, ${x2} ${y0 + (j === n ? 4 : 2)}`}
              fill="none"
              markerEnd="url(#xv-arrow)"
            />
          );
        })}
        {nodes.map((nd, i) => (
          <g key={i} data-status={nd.status ?? 'none'} className="xv-node">
            <rect x={cx(i) - W / 2} y={top} width={W} height={H} rx="6" />
            <text x={cx(i)} y={cy + 5} textAnchor="middle">
              {nd.v}
            </text>
            <title>{`${nd.v}${nd.status ? `, ${STATUS_WORD[nd.status]}` : ''}`}</title>
          </g>
        ))}
        <g className="xv-node xv-null" data-status="none">
          <rect x={cx(n) - 14} y={top + 4} width={28} height={H - 8} rx="6" />
          <text x={cx(n)} y={cy + 5} textAnchor="middle">
            ∅
          </text>
        </g>
        {chips.map((c) => (
          <g key={c.name} className="xv-ptr">
            <rect
              x={cx(c.i) - Math.max(15, c.name.length * 4 + 7)}
              y={top - 22 - c.l * 18 - 4}
              width={Math.max(30, c.name.length * 8 + 14)}
              height={16}
              rx="4"
            />
            <text x={cx(c.i)} y={top - 10 - c.l * 18 - 4} textAnchor="middle">
              {c.name}
            </text>
            <line x1={cx(c.i)} y1={top - 6 - c.l * 18 - 4 + 0} x2={cx(c.i)} y2={top - 2} />
          </g>
        ))}
      </svg>
    </div>
  );
}
