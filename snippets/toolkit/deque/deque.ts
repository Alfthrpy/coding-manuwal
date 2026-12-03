export class Deque<T> {
  // Deque dengan ring buffer: pushFront/pushBack/popFront/popBack semuanya O(1) amortized.
  // Pengganti Array.shift() yang O(n). Python: pakai collections.deque.
  private buf: (T | undefined)[];
  private head = 0; // indeks elemen terdepan
  private len = 0;

  constructor(capacity = 8) {
    this.buf = new Array<T | undefined>(Math.max(1, capacity));
  }

  get size(): number {
    return this.len;
  }

  isEmpty(): boolean {
    return this.len === 0;
  }

  private grow(): void {
    // gandakan kapasitas dan susun ulang supaya head kembali ke 0
    const next = new Array<T | undefined>(this.buf.length * 2);
    for (let i = 0; i < this.len; i++) next[i] = this.buf[(this.head + i) % this.buf.length];
    this.buf = next;
    this.head = 0;
  }

  pushBack(x: T): void {
    if (this.len === this.buf.length) this.grow();
    this.buf[(this.head + this.len) % this.buf.length] = x;
    this.len++;
  }

  pushFront(x: T): void {
    if (this.len === this.buf.length) this.grow();
    this.head = (this.head - 1 + this.buf.length) % this.buf.length;
    this.buf[this.head] = x;
    this.len++;
  }

  popFront(): T | undefined {
    if (this.len === 0) return undefined;
    const x = this.buf[this.head];
    this.buf[this.head] = undefined; // lepas referensi supaya bisa di-GC
    this.head = (this.head + 1) % this.buf.length;
    this.len--;
    return x;
  }

  popBack(): T | undefined {
    if (this.len === 0) return undefined;
    const idx = (this.head + this.len - 1) % this.buf.length;
    const x = this.buf[idx];
    this.buf[idx] = undefined;
    this.len--;
    return x;
  }

  peekFront(): T | undefined {
    return this.len === 0 ? undefined : this.buf[this.head];
  }

  peekBack(): T | undefined {
    return this.len === 0 ? undefined : this.buf[(this.head + this.len - 1) % this.buf.length];
  }

  /** Elemen ke-i dari depan (0 = terdepan); undefined bila di luar rentang. */
  at(i: number): T | undefined {
    return i < 0 || i >= this.len ? undefined : this.buf[(this.head + i) % this.buf.length];
  }

  toArray(): T[] {
    const out: T[] = [];
    for (let i = 0; i < this.len; i++) out.push(this.buf[(this.head + i) % this.buf.length] as T);
    return out;
  }
}
