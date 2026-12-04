/** Viz f1-02: hash table dari nol (bucket, tabrakan, pencarian) dan Two Sum dengan peta komplemen. */
import { useMemo, useState } from 'react';
import Player from './Player';
import ArrayView from './ArrayView';
import { ModeSwitch, PresetForm } from './PresetForm';
import {
  HASH_CODE,
  HASH_MAX_KEYS,
  TWO_SUM_CODE,
  hashTableFrames,
  twoSumFrames,
} from '../../viz/algos/hashing';
import { parseListAndInts } from '../../viz/parse';
import './xviz.css';

type Mode = 'table' | 'twosum';
const MODES: Record<Mode, string> = { table: 'Hash table dari nol', twosum: 'Two Sum dengan map' };

export default function HashingViz({
  initialMode = 'table',
  defaultDetailOpen = false,
}: {
  initialMode?: Mode;
  defaultDetailOpen?: boolean;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [keys, setKeys] = useState(['kucing', 'anjing', 'ikan', 'burung', 'sapi']);
  const [ts, setTs] = useState<{ nums: number[]; target: number }>({
    nums: [2, 11, 7, 15, 4],
    target: 9,
  });
  const frames = useMemo(
    () => (mode === 'table' ? hashTableFrames(keys, 'xyz') : twoSumFrames(ts.nums, ts.target)),
    [mode, keys, ts],
  );

  const form =
    mode === 'table' ? (
      <PresetForm
        key="t"
        label={`Kunci berupa kata huruf kecil (maksimal ${HASH_MAX_KEYS}, tiap kata maksimal 8 huruf)`}
        initial={keys.join(', ')}
        presets={[
          { label: 'Anagram (selalu bertabrakan)', text: 'abc, bca, cab, acb' },
          { label: 'Hewan', text: 'kucing, anjing, ikan, burung, sapi' },
        ]}
        parse={(t) => {
          const ks = t.split(/[\s,;]+/).filter(Boolean);
          if (ks.length < 1 || ks.length > HASH_MAX_KEYS)
            return { ok: false, error: `Isi 1 sampai ${HASH_MAX_KEYS} kata.` };
          const bad = ks.find((k) => !/^[a-z]{1,8}$/.test(k));
          if (bad)
            return {
              ok: false,
              error: `"${bad}" tidak valid. Pakai huruf kecil a sampai z, 1 sampai 8 huruf.`,
            };
          if (new Set(ks).size !== ks.length)
            return { ok: false, error: 'Kata tidak boleh sama; hash table menyimpan kunci unik.' };
          return { ok: true, value: ks };
        }}
        onApply={(v) => setKeys(v)}
      />
    ) : (
      <PresetForm
        key="s"
        label="Angka ; target, mis. 2 11 7 15 4 ; 9"
        initial={`${ts.nums.join(' ')} ; ${ts.target}`}
        presets={[
          { label: 'Tidak ada pasangan', text: '1 2 3 ; 100' },
          { label: 'Duplikat', text: '3 3 4 ; 6' },
        ]}
        parse={(t) => parseListAndInts(t, 1, '2 11 7 15 4 ; 9', { max: 12 })}
        onApply={(v) => setTs({ nums: v.list, target: v.rest[0]! })}
      />
    );

  return (
    <div>
      <ModeSwitch label="Pilih konsep" modes={MODES} value={mode} onChange={setMode} />
      <Player
        key={mode}
        title={MODES[mode]}
        summary={mode === 'table' ? `${keys.length} kunci, 5 bucket` : `target ${ts.target}`}
        frames={frames as never[]}
        render={(fr: { state: unknown }) => {
          if (mode === 'table') {
            const s = fr.state as ReturnType<typeof hashTableFrames>[number]['state'];
            return (
              <div className="xv-wrap">
                <div
                  className="xv-buckets"
                  role="img"
                  aria-label={`Hash table dengan ${s.size} bucket: ${s.buckets.map((b, i) => `bucket ${i}: ${b.join(', ') || 'kosong'}`).join('; ')}`}
                >
                  {s.buckets.map((b, i) => (
                    <div key={i} className="xv-bucket" data-hot={s.hot === i}>
                      <span className="xv-bucket-i">[{i}]</span>
                      <span className="xv-bucket-slot">
                        {b.length === 0 ? <span className="vz-dim">kosong</span> : null}
                        {b.map((k) => (
                          <span
                            key={k}
                            className="xv-chip"
                            data-hot={
                              s.matching === k
                                ? s.found
                                  ? 'good'
                                  : 'true'
                                : s.current === k && s.hot === i
                                  ? 'true'
                                  : undefined
                            }
                          >
                            {k}
                          </span>
                        ))}
                      </span>
                      {s.hot === i && s.current ? (
                        <span className="vz-dim">
                          ← h("{s.current}") = {i}
                        </span>
                      ) : null}
                    </div>
                  ))}
                </div>
                {s.found === false ? (
                  <p className="xv-label">Tidak ditemukan: hanya bucket ini yang perlu dipindai.</p>
                ) : null}
              </div>
            );
          }
          const s = fr.state as ReturnType<typeof twoSumFrames>[number]['state'];
          return (
            <div className="xv-wrap">
              <ArrayView data={s} />
              <div className="xv-chips" role="group" aria-label="Isi map: nilai ke indeks">
                <span className="vz-dim">map</span>
                {s.map.length === 0 ? <span className="vz-dim">kosong</span> : null}
                {s.map.map(([v, i]) => (
                  <span key={v} className="xv-chip" data-hot={s.need === v ? 'good' : undefined}>
                    {v}: {i}
                  </span>
                ))}
                {s.need !== null ? <span className="vz-dim">mencari {s.need}</span> : null}
              </div>
            </div>
          );
        }}
        legend={mode === 'table' ? ['aktif'] : ['aktif', 'banding', 'selesai']}
        code={{ title: 'Kode Python', lines: mode === 'table' ? HASH_CODE : TWO_SUM_CODE }}
        defaultDetailOpen={defaultDetailOpen}
        inputSlot={form}
      />
    </div>
  );
}
