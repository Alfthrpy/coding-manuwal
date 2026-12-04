export class QueueTwoStacks {
  // Antrean (FIFO) dari dua stack. push O(1); pop dan peek O(1) amortized.
  private inbox: number[] = []; // tempat push
  private outbox: number[] = []; // tempat pop; elemen terdepan ada di ujung

  push(x: number): void {
    this.inbox.push(x);
  }

  private shift(): void {
    if (this.outbox.length === 0) {
      // pindahkan hanya saat outbox habis
      while (this.inbox.length > 0) this.outbox.push(this.inbox.pop()!); // urutan terbalik = urutan antrean
    }
  }

  pop(): number {
    this.shift();
    const x = this.outbox.pop();
    if (x === undefined) throw new Error('antrean kosong');
    return x;
  }

  peek(): number {
    this.shift();
    const x = this.outbox[this.outbox.length - 1];
    if (x === undefined) throw new Error('antrean kosong');
    return x;
  }

  empty(): boolean {
    return this.inbox.length === 0 && this.outbox.length === 0;
  }
}
