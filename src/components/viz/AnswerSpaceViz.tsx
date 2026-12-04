/** Viz f2-04: binary search pada ruang jawaban (Split Array Largest Sum). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { PresetForm } from './PresetForm';
import { ANSWER_CODE, ANSWER_MAX_SPACE, answerFrames } from '../../viz/algos/answerSpace';
import { parseListAndInts } from '../../viz/parse';
import './xviz.css';

export default function AnswerSpaceViz({
  defaultDetailOpen = false,
}: {
  defaultDetailOpen?: boolean;
}) {
  const [inp, setInp] = useState({ nums: [7, 2, 5, 10, 8], m: 2 });
  const frames = useMemo(() => answerFrames(inp.nums, inp.m), [inp]);
  return (
    <Player
      title="Binary search pada jawaban: Split Array Largest Sum"
      summary={`nums = [${inp.nums.join(', ')}], m = ${inp.m}`}
      frames={frames}
      render={(f) => (
        <div className="xv-wrap">
          <p className="xv-label">ruang jawaban: kandidat nilai "jumlah terbesar per bagian"</p>
          <ArrayView data={f.state.space} label="Ruang jawaban" />
          <p className="xv-label">
            nums dibagi serakah dengan batas {f.state.limit ?? '?'} (warna bergantian = bagian
            berbeda)
          </p>
          <ArrayView data={f.state.nums} label="Array dan pembagiannya" />
          {f.state.groups.length ? (
            <p className="xv-chips">
              {f.state.groups.map((g, i) => (
                <span key={i} className="xv-chip">
                  {g.join('+')} = {g.reduce((a, b) => a + b, 0)}
                </span>
              ))}
              <span className="xv-chip" data-hot={f.state.feasible ? 'good' : 'bad'}>
                {f.state.groups.length} bagian {f.state.feasible ? '<=' : '>'} {f.state.m}:{' '}
                {f.state.feasible ? 'layak' : 'tidak layak'}
              </span>
            </p>
          ) : null}
        </div>
      )}
      legend={['kandidat', 'aktif', 'buang', 'selesai']}
      code={{ title: 'Kode Python', lines: ANSWER_CODE }}
      defaultDetailOpen={defaultDetailOpen}
      inputSlot={
        <PresetForm
          label="nums (maksimal 8, tiap angka 1 sampai 15) ; m"
          initial={`${inp.nums.join(' ')} ; ${inp.m}`}
          presets={[
            { label: 'm = 1', text: '4 3 6 2 ; 1' },
            { label: 'm = n', text: '4 3 6 2 ; 4' },
          ]}
          parse={(t) => {
            const p = parseListAndInts(t, 1, '7 2 5 10 8 ; 2', { max: 8 });
            if (!p.ok) return p;
            const { list, rest } = p.value;
            if (list.some((v) => v < 1 || v > 15))
              return { ok: false, error: 'Tiap angka harus 1 sampai 15.' };
            const m = rest[0]!;
            if (m < 1 || m > list.length)
              return { ok: false, error: `m harus 1 sampai ${list.length}.` };
            const span = list.reduce((a, b) => a + b, 0) - Math.max(...list) + 1;
            if (span > ANSWER_MAX_SPACE)
              return {
                ok: false,
                error: `Ruang jawaban terlalu lebar (${span} kandidat, maksimal ${ANSWER_MAX_SPACE}). Pakai angka lebih kecil atau lebih sedikit.`,
              };
            return { ok: true, value: { nums: list, m } };
          }}
          onApply={(v) => setInp(v)}
        />
      }
    />
  );
}
