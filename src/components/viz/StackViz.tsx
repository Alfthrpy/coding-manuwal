/** Viz f1-06 dan f1-08: stack untuk kurung, postfix, min-stack, dan queue dari dua stack. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import StackView from './StackView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  STACK_CODE,
  STACK_MAX,
  stackFrames,
  type StackMode,
  type StackScene,
} from '../../viz/algos/stackScenes';
import './xviz.css';

const ALL: Record<StackMode, string> = {
  paren: 'Validasi kurung',
  rpn: 'Postfix (RPN)',
  minstack: 'Min stack',
  twostacks: 'Queue dari 2 stack',
};
const DEFAULT: Record<StackMode, string> = {
  paren: '{[()]}',
  rpn: '2 1 + 3 *',
  minstack: '5 3 7 p 2 p p',
  twostacks: '1 2 3 d 4 d d d',
};
const PRESETS: Record<StackMode, { label: string; text: string }[]> = {
  paren: [
    { label: 'Salah urutan', text: '{[(])}' },
    { label: 'Pembuka sisa', text: '((()' },
    { label: 'Penutup berlebih', text: '())' },
  ],
  rpn: [
    { label: 'Pengurangan', text: '5 3 -' },
    { label: 'LeetCode', text: '4 13 5 / +' },
  ],
  minstack: [{ label: 'Minimum kembali', text: '2 0 3 0 p p p' }],
  twostacks: [{ label: 'Selang-seling', text: '1 d 2 d 3 d' }],
};
const LABEL: Record<StackMode, string> = {
  paren: 'String kurung ( ) [ ] { } (maksimal 16 karakter)',
  rpn: 'Token dipisah spasi: angka dan + - * / (maksimal 16 token)',
  minstack: 'Operasi: angka = push, p = pop (maksimal 16)',
  twostacks: 'Operasi: angka = enqueue, d = dequeue (maksimal 16)',
};

export default function StackViz({
  modes = ['paren', 'rpn', 'minstack'],
  defaultDetailOpen = false,
}: {
  modes?: StackMode[];
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<StackMode>(modes[0]!);
  const [text, setText] = useState(DEFAULT[modes[0]!]);
  const frames = useMemo(() => stackFrames(mode, text), [mode, text]);
  const labels = Object.fromEntries(modes.map((m) => [m, ALL[m]])) as Record<StackMode, string>;
  const pick = (m: StackMode) => {
    setMode(m);
    setText(DEFAULT[m]);
  };
  return (
    <div>
      {modes.length > 1 ? (
        <ModeSwitch label="Pilih kasus" modes={labels} value={mode} onChange={pick} />
      ) : null}
      <Player
        key={mode}
        title={ALL[mode]}
        summary={text}
        frames={frames}
        render={(f) => {
          const s: StackScene = f.state;
          return (
            <div className="xv-wrap">
              {s.seq ? <ArrayView data={s.seq} label="Input yang sedang dibaca" /> : null}
              <div className="xv-row">
                {s.stacks.map((st) => (
                  <div key={st.title} className="xv-fixed">
                    <p className="xv-label">{st.title}</p>
                    <StackView data={st.data} />
                  </div>
                ))}
                {s.result ? (
                  <div className="xv-fixed">
                    <p className="xv-label">hasil</p>
                    <span
                      className="xv-chip"
                      data-hot={s.result === 'tidak valid' ? 'bad' : 'good'}
                    >
                      {s.result}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          );
        }}
        legend={['aktif', 'banding', 'buang']}
        code={{ title: 'Kode Python', lines: STACK_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            key={mode + text}
            label={LABEL[mode]}
            initial={text}
            presets={PRESETS[mode]}
            parse={(t) => {
              const clean = t.trim();
              if (!clean) return { ok: false, error: 'Isi minimal satu karakter atau token.' };
              if (mode === 'paren') {
                const s = clean.replace(/\s+/g, '');
                if (!/^[()[\]{}]+$/.test(s))
                  return { ok: false, error: 'Pakai hanya ( ) [ ] { }.' };
                return s.length > STACK_MAX
                  ? { ok: false, error: `Maksimal ${STACK_MAX} karakter.` }
                  : { ok: true, value: s };
              }
              const toks = clean.split(/[\s,]+/).filter(Boolean);
              if (toks.length > STACK_MAX)
                return { ok: false, error: `Maksimal ${STACK_MAX} token.` };
              const ok =
                mode === 'rpn'
                  ? /^(-?\d{1,4}|[+\-*/])$/
                  : mode === 'minstack'
                    ? /^(-?\d{1,3}|p)$/
                    : /^(\d{1,3}|d)$/;
              const bad = toks.find((x) => !ok.test(x));
              return bad
                ? { ok: false, error: `"${bad}" tidak valid untuk mode ini.` }
                : { ok: true, value: toks.join(' ') };
            }}
            onApply={(v) => setText(v)}
          />
        }
      />
    </div>
  );
}
