/** Tabel DP: header tanpa kotak, sel terisi, sumber nilai berpanah, aturan rekurens di bawah. */
import type { TableData } from '../../viz/types';
import { FROM_ARROW, STATUS_WORD } from '../../viz/helpers';

export default function TableView({ data }: { data: TableData }) {
  const { rowHeaders, colHeaders, cells, activeRow, activeCol, rule } = data;
  return (
    <div className="vz-table-wrap">
      <table className="vz-table">
        <thead>
          <tr>
            <th aria-hidden="true" />
            {colHeaders.map((h, c) => (
              <th key={c} scope="col" data-active={activeCol === c}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {cells.map((row, r) => (
            <tr key={r}>
              <th scope="row" data-active={activeRow === r}>
                {rowHeaders[r]}
              </th>
              {row.map((c, k) => {
                const filled = c.v !== undefined;
                return (
                  <td key={k}>
                    <div
                      className="vz-cell vz-dp"
                      data-status={c.status ?? (filled ? 'filled' : 'none')}
                      aria-label={`${rowHeaders[r] ?? r}, ${colHeaders[k] ?? k}: ${filled ? c.v : 'belum terisi'}${c.status ? `, ${STATUS_WORD[c.status]}` : ''}`}
                    >
                      <span aria-hidden="true">{filled ? c.v : '·'}</span>
                      {c.from ? (
                        <span className="vz-from" aria-hidden="true">
                          {FROM_ARROW[c.from]}
                        </span>
                      ) : null}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {rule ? <p className="vz-rule">{rule}</p> : null}
    </div>
  );
}
