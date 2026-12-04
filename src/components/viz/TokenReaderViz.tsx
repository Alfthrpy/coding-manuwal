/** Viz f0-04: pembaca token. Penunjuk pos berjalan di atas daftar token hasil read().split(). */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  TOKEN_CODE,
  TOKEN_DEFAULT,
  TOKEN_MAX,
  tokenFrames,
  type TokenProgram,
} from '../../viz/algos/tokenReader';
import './xviz.css';

const MODES: Record<TokenProgram, string> = {
  array: 'n lalu n angka',
  queries: 'n q, array, q query',
};

export default function TokenReaderViz({
  defaultDetailOpen = false,
}: {
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<TokenProgram>('array');
  const [text, setText] = useState(TOKEN_DEFAULT.array);
  const frames = useMemo(() => tokenFrames(text, mode), [text, mode]);
  const pick = (m: TokenProgram) => {
    setMode(m);
    setText(TOKEN_DEFAULT[m]);
  };
  return (
    <div>
      <ModeSwitch label="Format input" modes={MODES} value={mode} onChange={pick} />
      <Player
        title="Membaca input sebagai aliran token"
        summary={JSON.stringify(text)}
        frames={frames}
        render={(f) => <ArrayView data={f.state} label="Token input" />}
        legend={['aktif', 'selesai']}
        code={{ title: 'Kode Python', lines: TOKEN_CODE[mode] }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={
          <PresetForm
            key={mode + text}
            label={`Isi input (spasi atau baris baru memisahkan token, maksimal ${TOKEN_MAX} token)`}
            initial={text.replace(/\n/g, ' ')}
            presets={[
              { label: 'Contoh benar', text: TOKEN_DEFAULT[mode] },
              { label: 'Token kurang', text: mode === 'array' ? '5 1 2' : '3 2 5 1 7 1 2' },
              { label: 'Token berlebih', text: mode === 'array' ? '2 7 8 9 9' : '3 1 5 1 7 1 2' },
            ]}
            parse={(t) => {
              const toks = t.split(/\s+/).filter(Boolean);
              if (toks.length > TOKEN_MAX)
                return {
                  ok: false,
                  error: `Terlalu banyak token (${toks.length}). Maksimal ${TOKEN_MAX}.`,
                };
              const bad = toks.find((x) => !/^-?\d{1,6}$/.test(x));
              if (bad)
                return { ok: false, error: `"${bad}" bukan bilangan bulat (maksimal 6 digit).` };
              return { ok: true, value: t.trim() };
            }}
            onApply={(v) => setText(v)}
          />
        }
      />
    </div>
  );
}
