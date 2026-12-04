/**
 * Viz f1-06 dan f1-08 (sebagian): stack dan queue. Mode 'paren' (validasi kurung), 'rpn' (evaluasi postfix),
 * 'minstack' (min dalam O(1) dengan stack paralel), 'twostacks' (queue dari dua stack).
 */
import type { ArrayData, Frame, StackData, StackItem, Status } from '../types';

export type StackMode = 'paren' | 'rpn' | 'minstack' | 'twostacks';
export type StackScene = {
  seq?: ArrayData;
  stacks: { title: string; data: StackData }[];
  result?: string;
};
export type StackFrame = Frame<StackScene>;
export const STACK_MAX = 16;

export const STACK_CODE: Record<StackMode, readonly string[]> = {
  paren: [
    'pair = {")": "(", "]": "[", "}": "{"}',
    'stack = []',
    'for ch in s:',
    '    if ch in "([{": stack.append(ch)',
    '    else:',
    '        if not stack or stack.pop() != pair[ch]: return False',
    'return not stack',
  ],
  rpn: [
    'stack = []',
    'for tok in tokens:',
    '    if tok adalah angka: stack.append(int(tok))',
    '    else:',
    '        b = stack.pop(); a = stack.pop()   # b dulu!',
    '        stack.append(apply(tok, a, b))',
    'return stack[0]',
  ],
  minstack: [
    'push(x): data.append(x)',
    '         mins.append(min(x, mins[-1] if mins else x))',
    'pop():   data.pop(); mins.pop()',
    'get_min(): return mins[-1]   # O(1)',
  ],
  twostacks: [
    'enqueue(x): inbox.append(x)',
    'dequeue():',
    '    if not outbox:',
    '        while inbox: outbox.append(inbox.pop())   # balik urutan',
    '    return outbox.pop()',
  ],
};

let uid = 0;
const item = (v: string | number, status?: Status): StackItem => ({
  id: `s${uid++}`,
  v,
  ...(status ? { status } : {}),
});
const PAIR: Record<string, string> = { ')': '(', ']': '[', '}': '{' };

export function parenFrames(s: string): StackFrame[] {
  const f: StackFrame[] = [];
  const st: StackItem[] = [];
  const seq = (cur = -1, bad = false): ArrayData => ({
    cells: [...s].map((v, i) => ({
      v,
      ...(i === cur
        ? { status: bad ? ('banding' as const) : ('aktif' as const) }
        : i < cur
          ? { status: 'kandidat' as const }
          : {}),
    })),
    pointers: cur >= 0 ? { i: cur } : {},
  });
  const scene = (cur = -1, bad = false, extra?: string): StackScene => ({
    seq: seq(cur, bad),
    stacks: [{ title: 'stack', data: { items: st.map((x) => ({ ...x })) } }],
    ...(extra ? { result: extra } : {}),
  });
  f.push({
    state: scene(),
    message:
      'Stack menyimpan kurung pembuka yang belum ditutup. Kurung penutup yang datang harus cocok dengan yang paling atas.',
    line: 2,
    vars: { 'isi stack': 0 },
  });
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]!;
    if ('([{'.includes(ch)) {
      st.push(item(ch, 'aktif'));
      f.push({
        state: scene(i),
        message: `'${ch}' adalah pembuka: push. Ia menunggu pasangannya.`,
        line: 4,
        vars: { i, ch, 'isi stack': st.length },
      });
      st[st.length - 1] = { ...st[st.length - 1]!, status: undefined };
      continue;
    }
    const top = st[st.length - 1];
    const ok = top !== undefined && top.v === PAIR[ch];
    f.push({
      state: scene(i, !ok),
      message: !top
        ? `'${ch}' adalah penutup tetapi stack kosong: tidak ada pembuka yang bisa ditutup.`
        : ok
          ? `'${ch}' penutup, top = '${top.v}' cocok: pop.`
          : `'${ch}' penutup, tetapi top = '${top.v}', bukan pasangannya. Pembuka lain belum ditutup di antaranya.`,
      line: 6,
      vars: { i, ch, top: top?.v ?? '-', 'isi stack': st.length },
      question: {
        text: `'${ch}' datang. Top stack: ${top ? `'${top.v}'` : '(kosong)'}. Valid?`,
        options: ['Cocok, pop', 'Tidak cocok, string tidak valid'],
        answer: ok ? 0 : 1,
        why: ok
          ? 'Pembuka terdekat yang belum ditutup adalah yang paling atas, dan ia pasangan penutup ini.'
          : 'Penutup harus menutup pembuka TERDEKAT yang belum ditutup. Kalau bukan, urutan bersarangnya salah.',
      },
    });
    if (!ok) {
      f.push({
        state: scene(i, true, 'tidak valid'),
        message: 'Berhenti: string tidak valid.',
        vars: { hasil: false },
      });
      return f;
    }
    st.pop();
  }
  const valid = st.length === 0;
  f.push({
    state: scene(-1, false, valid ? 'valid' : 'tidak valid'),
    message: valid
      ? 'String habis dan stack kosong: semua pembuka sudah ditutup. Valid.'
      : `String habis tetapi stack masih berisi ${st.length} pembuka yang belum ditutup. Tidak valid.`,
    line: 7,
    vars: { hasil: valid },
  });
  return f;
}

const OPS: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => Math.trunc(a / b),
};

export function rpnFrames(tokens: string[]): StackFrame[] {
  const f: StackFrame[] = [];
  const st: StackItem[] = [];
  const seq = (cur = -1): ArrayData => ({
    cells: tokens.map((v, i) => ({
      v,
      ...(i === cur
        ? { status: 'aktif' as const }
        : i < cur
          ? { status: 'kandidat' as const }
          : {}),
    })),
    pointers: cur >= 0 ? { i: cur } : {},
  });
  const scene = (cur = -1, result?: string): StackScene => ({
    seq: seq(cur),
    stacks: [{ title: 'stack angka', data: { items: st.map((x) => ({ ...x })) } }],
    ...(result ? { result } : {}),
  });
  f.push({
    state: scene(),
    message:
      'Postfix (RPN) menulis operator SETELAH operannya, jadi tidak perlu kurung. Angka masuk stack; operator mengambil dua angka teratas.',
    line: 1,
    vars: {},
  });
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i]!;
    if (OPS[t]) {
      if (st.length < 2) {
        f.push({
          state: scene(i),
          message: `Operator '${t}' butuh dua operan, tetapi stack hanya berisi ${st.length}. Ekspresi tidak valid.`,
          line: 5,
          vars: { i },
        });
        return f;
      }
      const b = Number(st.pop()!.v);
      const a = Number(st.pop()!.v);
      if (t === '/' && b === 0) {
        f.push({ state: scene(i), message: 'Pembagian dengan nol.', line: 5, vars: { a, b } });
        return f;
      }
      const r = OPS[t]!(a, b);
      f.push({
        state: scene(i),
        message: `'${t}': pop b = ${b} lebih dulu, lalu a = ${a}. Hitung a ${t} b = ${a} ${t} ${b} = ${r}${t === '/' ? ' (dibulatkan ke arah nol)' : ''}.`,
        line: 5,
        vars: { a, b, hasil: r },
        question:
          r !== OPS[t]!(b, a)
            ? {
                text: `Stack: ... ${a}, ${b} (${b} di atas). Operator '${t}'. Hasilnya?`,
                options: [String(r), String(OPS[t]!(b, a))],
                answer: 0,
                why: `Operan yang di-pop PERTAMA adalah b (kanan). Urutan penting untuk '-' dan '/': ${a} ${t} ${b}, bukan ${b} ${t} ${a}.`,
              }
            : undefined,
      });
      st.push(item(r, 'aktif'));
      f.push({
        state: scene(i),
        message: `Push ${r} kembali ke stack.`,
        line: 6,
        vars: { 'isi stack': st.length },
      });
      st[st.length - 1] = { ...st[st.length - 1]!, status: undefined };
    } else {
      st.push(item(Number(t), 'aktif'));
      f.push({
        state: scene(i),
        message: `'${t}' adalah angka: push.`,
        line: 3,
        vars: { i, 'isi stack': st.length },
      });
      st[st.length - 1] = { ...st[st.length - 1]!, status: undefined };
    }
  }
  f.push({
    state: scene(-1, st.length === 1 ? String(st[0]!.v) : 'tidak valid'),
    message:
      st.length === 1
        ? `Token habis; satu angka tersisa, ${st[0]!.v}, adalah nilai ekspresi.`
        : `Token habis tetapi stack berisi ${st.length} angka: ekspresi tidak valid.`,
    line: 7,
    vars: { hasil: st.length === 1 ? st[0]!.v : 'tidak valid' },
  });
  return f;
}

/** ops: angka = push, 'p' = pop. */
export function minStackFrames(ops: (number | 'p')[]): StackFrame[] {
  const f: StackFrame[] = [];
  const data: StackItem[] = [];
  const mins: StackItem[] = [];
  const scene = (): StackScene => ({
    stacks: [
      { title: 'data', data: { items: data.map((x) => ({ ...x })) } },
      { title: 'min', data: { items: mins.map((x) => ({ ...x })), topLabel: 'min' } },
    ],
  });
  const clear = () => {
    data.forEach((_, i) => (data[i] = { ...data[i]!, status: undefined }));
    mins.forEach((_, i) => (mins[i] = { ...mins[i]!, status: undefined }));
  };
  f.push({
    state: scene(),
    message:
      'Masalah: dengan satu stack, mencari minimum butuh memindai semua isi (O(n)). Solusi: stack kedua yang di tiap level menyimpan "minimum dari bawah sampai level ini".',
    line: 1,
    vars: { 'min saat ini': '-' },
  });
  for (const op of ops) {
    clear();
    if (op === 'p') {
      if (!data.length) {
        f.push({
          state: scene(),
          message: 'pop pada stack kosong: dilewati.',
          line: 3,
          vars: { 'min saat ini': '-' },
        });
        continue;
      }
      data[data.length - 1] = { ...data[data.length - 1]!, status: 'buang' };
      mins[mins.length - 1] = { ...mins[mins.length - 1]!, status: 'buang' };
      f.push({
        state: scene(),
        message: `pop: buang ${data[data.length - 1]!.v} dari data DAN level minimumnya. Minimum kembali ke nilai level di bawahnya tanpa memindai apa pun.`,
        line: 3,
        vars: { 'min saat ini': mins.length > 1 ? mins[mins.length - 2]!.v : '-' },
      });
      data.pop();
      mins.pop();
    } else {
      const m = mins.length ? Math.min(op, Number(mins[mins.length - 1]!.v)) : op;
      data.push(item(op, 'aktif'));
      mins.push(item(m, 'aktif'));
      f.push({
        state: scene(),
        message: `push ${op}: minimum baru = min(${op}, ${mins.length > 1 ? mins[mins.length - 2]!.v : op}) = ${m}. Dicatat di level yang sama.`,
        line: 1,
        vars: { 'min saat ini': m },
        question: {
          text: `Setelah push ${op}, berapa isi level baru di stack min?`,
          options: [String(m), String(op === m ? m + 1 : op)],
          answer: 0,
          why: `Minimum dari semua elemen sampai level ini = min(${op}, minimum sebelumnya).`,
        },
      });
    }
  }
  clear();
  f.push({
    state: scene(),
    message: mins.length
      ? `get_min() cukup membaca puncak stack min: ${mins[mins.length - 1]!.v}. O(1).`
      : 'Stack kosong.',
    line: 4,
    vars: { 'min saat ini': mins.length ? mins[mins.length - 1]!.v : '-' },
  });
  return f;
}

/** ops: angka = enqueue, 'd' = dequeue. */
export function twoStacksFrames(ops: (number | 'd')[]): StackFrame[] {
  const f: StackFrame[] = [];
  const inbox: StackItem[] = [];
  const outbox: StackItem[] = [];
  const outLog: number[] = [];
  const scene = (): StackScene => ({
    stacks: [
      { title: 'inbox', data: { items: inbox.map((x) => ({ ...x })) } },
      { title: 'outbox', data: { items: outbox.map((x) => ({ ...x })) } },
    ],
    result: outLog.length ? `keluar: ${outLog.join(', ')}` : undefined,
  });
  const clear = () => {
    inbox.forEach((_, i) => (inbox[i] = { ...inbox[i]!, status: undefined }));
    outbox.forEach((_, i) => (outbox[i] = { ...outbox[i]!, status: undefined }));
  };
  f.push({
    state: scene(),
    message:
      'Queue itu FIFO, stack itu LIFO. Memindahkan isi satu stack ke stack lain membalik urutannya; dua kali membalik = urutan asli. Itulah trik queue dari dua stack.',
    line: 1,
    vars: {},
  });
  for (const op of ops) {
    clear();
    if (op === 'd') {
      if (!outbox.length) {
        if (!inbox.length) {
          f.push({
            state: scene(),
            message: 'dequeue pada queue kosong: dilewati.',
            line: 2,
            vars: {},
          });
          continue;
        }
        f.push({
          state: scene(),
          message: `outbox kosong, jadi pindahkan SEMUA isi inbox ke outbox (${inbox.length} elemen). Elemen tertua, yang paling bawah di inbox, akan berakhir paling atas.`,
          line: 3,
          vars: { dipindah: inbox.length },
        });
        while (inbox.length) {
          const x = inbox.pop()!;
          outbox.push({ ...x, status: 'aktif' });
          f.push({
            state: scene(),
            message: `Pop ${x.v} dari inbox, push ke outbox.`,
            line: 4,
            vars: { dipindah: x.v },
          });
          clear();
        }
      }
      const x = outbox.pop()!;
      outLog.push(Number(x.v));
      f.push({
        state: scene(),
        message: `dequeue: pop dari puncak outbox mengeluarkan ${x.v}, elemen yang masuk paling awal.`,
        line: 5,
        vars: { keluar: x.v },
        question: undefined,
      });
    } else {
      inbox.push(item(op, 'aktif'));
      f.push({
        state: scene(),
        message: `enqueue ${op}: push ke inbox. O(1).`,
        line: 1,
        vars: { masuk: op },
      });
    }
  }
  clear();
  f.push({
    state: scene(),
    message:
      'Tiap elemen dipindah paling banyak sekali dari inbox ke outbox, jadi biaya amortized tiap operasi O(1) walaupun satu dequeue bisa memindahkan banyak elemen.',
    vars: { 'urutan keluar': outLog.join(', ') || '-' },
  });
  return f;
}

export function stackFrames(mode: StackMode, input: string): StackFrame[] {
  if (mode === 'paren') return parenFrames(input.replace(/\s+/g, ''));
  if (mode === 'rpn') return rpnFrames(input.split(/\s+/).filter(Boolean));
  const ops = input
    .split(/[\s,]+/)
    .filter(Boolean)
    .map((t) => (/^-?\d+$/.test(t) ? Number(t) : mode === 'twostacks' ? 'd' : 'p')) as (
    number | 'p' | 'd'
  )[];
  return mode === 'minstack'
    ? minStackFrames(ops as (number | 'p')[])
    : twoStacksFrames(ops as (number | 'd')[]);
}
