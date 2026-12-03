/**
 * Penyimpanan progress belajar di localStorage (PLAN §5.4).
 * Bentuk data: { lessons: { [id]: isoDate }, problems: { [url]: isoDate }, notes? }
 */

export const STORAGE_KEY = 'dsa-dojo:v1';

export interface ProgressData {
  lessons: Record<string, string>;
  problems: Record<string, string>;
  notes?: Record<string, string>;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

export interface ProgressStore {
  get(): ProgressData;
  isLessonDone(id: string): boolean;
  isProblemDone(url: string): boolean;
  toggleLesson(id: string): boolean;
  toggleProblem(url: string): boolean;
  subscribe(listener: (data: ProgressData) => void): () => void;
  exportJSON(): string;
  importJSON(json: string): void;
}

const empty = (): ProgressData => ({ lessons: {}, problems: {} });

function isRecordOfStrings(v: unknown): v is Record<string, string> {
  return (
    typeof v === 'object' &&
    v !== null &&
    !Array.isArray(v) &&
    Object.values(v).every((x) => typeof x === 'string')
  );
}

/** Ubah JSON apa pun menjadi ProgressData yang valid; lempar Error bila bentuknya salah. */
export function parseProgress(raw: string): ProgressData {
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== 'object' || parsed === null || Array.isArray(parsed)) {
    throw new Error('Format progress tidak valid');
  }
  const obj = parsed as Record<string, unknown>;
  const lessons = obj.lessons ?? {};
  const problems = obj.problems ?? {};
  if (!isRecordOfStrings(lessons) || !isRecordOfStrings(problems)) {
    throw new Error('Format progress tidak valid');
  }
  const data: ProgressData = { lessons: { ...lessons }, problems: { ...problems } };
  if (obj.notes !== undefined) {
    if (!isRecordOfStrings(obj.notes)) throw new Error('Format progress tidak valid');
    data.notes = { ...obj.notes };
  }
  return data;
}

function memoryStorage(): StorageLike {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v) };
}

export function createStore(
  storage: StorageLike = memoryStorage(),
  now: () => Date = () => new Date(),
): ProgressStore {
  const listeners = new Set<(data: ProgressData) => void>();

  function read(): ProgressData {
    try {
      const raw = storage.getItem(STORAGE_KEY);
      return raw ? parseProgress(raw) : empty();
    } catch {
      return empty(); // data rusak atau storage diblokir → mulai kosong
    }
  }

  function write(data: ProgressData): void {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // storage penuh/diblokir: perubahan tetap diumumkan untuk sesi ini
    }
    for (const l of listeners) l(data);
  }

  function toggle(kind: 'lessons' | 'problems', key: string): boolean {
    const data = read();
    const done = key in data[kind];
    if (done) delete data[kind][key];
    else data[kind][key] = now().toISOString();
    write(data);
    return !done;
  }

  return {
    get: read,
    isLessonDone: (id) => id in read().lessons,
    isProblemDone: (url) => url in read().problems,
    toggleLesson: (id) => toggle('lessons', id),
    toggleProblem: (url) => toggle('problems', url),
    subscribe(listener) {
      listeners.add(listener);
      return () => void listeners.delete(listener);
    },
    exportJSON: () => JSON.stringify(read(), null, 2),
    importJSON(json) {
      write(parseProgress(json));
    },
  };
}

// --- store default untuk browser ---------------------------------------------------------

let defaultStore: ProgressStore | undefined;

function browserStorage(): StorageLike | undefined {
  try {
    return typeof localStorage === 'undefined' ? undefined : localStorage;
  } catch {
    return undefined; // akses localStorage bisa melempar (mode privat/blokir cookie)
  }
}

/** Store tunggal yang dipakai semua island; ikut sinkron antar tab lewat event `storage`. */
export function getStore(): ProgressStore {
  if (!defaultStore) {
    defaultStore = createStore(browserStorage());
    if (typeof window !== 'undefined') {
      const store = defaultStore;
      window.addEventListener('storage', (e) => {
        if (e.key === STORAGE_KEY) {
          const data = store.get();
          window.dispatchEvent(new CustomEvent('dsa-dojo:progress', { detail: data }));
        }
      });
    }
  }
  return defaultStore;
}

export const get = (): ProgressData => getStore().get();
export const toggleLesson = (id: string): boolean => getStore().toggleLesson(id);
export const toggleProblem = (url: string): boolean => getStore().toggleProblem(url);
export const subscribe = (l: (d: ProgressData) => void): (() => void) => getStore().subscribe(l);
export const exportJSON = (): string => getStore().exportJSON();
export const importJSON = (json: string): void => getStore().importJSON(json);
