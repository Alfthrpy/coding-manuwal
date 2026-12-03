/** Array horizontal: sel, pointer yang meluncur, garis rentang yang melebar/menyempit, indeks. */
import { useEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import type { ArrayData } from '../../viz/types';
import { cellLabel, maxPointerLevel, placePointers } from '../../viz/helpers';

export default function ArrayView({ data, label }: { data: ArrayData; label?: string }) {
  const { cells, pointers, moved = [], range } = data;
  const n = cells.length;
  const placed = placePointers(pointers, n);
  const levels = maxPointerLevel(placed) + 1;
  const stageRef = useRef<HTMLDivElement>(null);

  // Kamera: bila array lebih lebar dari panggung, geser agar sel yang berubah terlihat.
  const focus = placed.find((p) => moved.includes(p.name))?.index ?? placed[0]?.index ?? -1;
  useEffect(() => {
    const el = stageRef.current?.querySelector<HTMLElement>(`[data-i="${focus}"]`);
    const box = stageRef.current?.parentElement;
    if (!el || !box || box.scrollWidth <= box.clientWidth) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    box.scrollTo({
      left: el.offsetLeft - box.clientWidth / 2 + el.offsetWidth / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [focus]);

  if (n === 0) return <p className="vz-empty">Array kosong</p>;

  const style = { '--n': n, '--lv': levels } as CSSProperties;
  return (
    <div
      className="vz-arr"
      style={style}
      ref={stageRef}
      role="img"
      aria-label={label ?? `Array berisi ${n} angka`}
    >
      <div className="vz-ptrs">
        {placed.map((p) => (
          <div
            key={p.name}
            className="vz-ptr"
            data-moved={moved.includes(p.name)}
            style={{ '--i': p.index, '--lvl': p.level } as CSSProperties}
          >
            <span className="vz-ptr-chip">{p.name}</span>
            <span className="vz-ptr-tip" />
          </div>
        ))}
      </div>
      <div className="vz-arr-row">
        {cells.map((c, i) => (
          <div key={i} className="vz-col" data-i={i}>
            <div
              className="vz-cell"
              data-status={c.status ?? 'none'}
              aria-label={cellLabel(
                i,
                c.v,
                c.status,
                placed.filter((p) => p.index === i).map((p) => p.name),
              )}
            >
              <span aria-hidden="true">{c.v}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="vz-rangeline" aria-hidden="true">
        {range ? (
          <span
            className="vz-range"
            style={{ '--lo': range[0], '--len': range[1] - range[0] + 1 } as CSSProperties}
          />
        ) : null}
      </div>
      <div className="vz-idx-row" aria-hidden="true">
        {cells.map((_, i) => (
          <span key={i} className="vz-idx">
            {i}
          </span>
        ))}
      </div>
    </div>
  );
}
