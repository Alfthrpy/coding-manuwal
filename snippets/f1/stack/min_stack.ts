export class MinStack {
  // Stack dengan getMin() O(1). Tiap elemen menyimpan juga minimum sampai elemen itu.
  private items: [number, number][] = []; // [nilai, minimum dari dasar sampai nilai ini]

  push(x: number): void {
    const last = this.items[this.items.length - 1];
    this.items.push([x, last === undefined ? x : Math.min(x, last[1])]);
  }

  pop(): number {
    const it = this.items.pop();
    if (it === undefined) throw new Error('stack kosong');
    return it[0];
  }

  top(): number {
    const it = this.items[this.items.length - 1];
    if (it === undefined) throw new Error('stack kosong');
    return it[0];
  }

  getMin(): number {
    const it = this.items[this.items.length - 1];
    if (it === undefined) throw new Error('stack kosong');
    return it[1];
  }

  get size(): number {
    return this.items.length;
  }
}
