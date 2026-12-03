/** Stack vertikal: atas = top. Elemen baru masuk dari atas; elemen buang memudar. */
import type { StackData } from '../../viz/types';
import { STATUS_WORD } from '../../viz/helpers';

export default function StackView({ data }: { data: StackData }) {
  const { items, topLabel = 'top' } = data;
  const shown = [...items].reverse();
  return (
    <div
      className="vz-stack"
      role="img"
      aria-label={`Stack berisi ${items.length} elemen${items.length ? `, paling atas ${items[items.length - 1]!.v}` : ''}`}
    >
      {items.length === 0 ? <p className="vz-empty">Stack kosong</p> : null}
      {shown.map((it, k) => (
        <div key={it.id} className="vz-stack-row">
          <span className="vz-stack-top" aria-hidden="true">
            {k === 0 ? `${topLabel} →` : ''}
          </span>
          <div className="vz-cell vz-stack-cell" data-status={it.status ?? 'none'}>
            <span aria-hidden="true">{it.v}</span>
            <span className="vz-sr">
              {it.v}
              {it.status ? `, ${STATUS_WORD[it.status]}` : ''}
              {k === 0 ? `, ${topLabel}` : ''}
            </span>
          </div>
        </div>
      ))}
      <div className="vz-stack-base" aria-hidden="true" />
    </div>
  );
}
