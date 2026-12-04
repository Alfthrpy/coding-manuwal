class LruNode {
  prev: LruNode = this;
  next: LruNode = this;
  constructor(
    public key = 0,
    public val = 0,
  ) {}
}

export class LRUCache {
  // Cache dengan kapasitas tetap; yang paling lama tidak dipakai dibuang. get dan put O(1).
  private map = new Map<number, LruNode>();
  private head = new LruNode(); // node bayangan; head.next = paling baru, head.prev = paling lama

  constructor(private capacity: number) {}

  private unlink(node: LruNode): void {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  private pushFront(node: LruNode): void {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key: number): number {
    const node = this.map.get(key);
    if (node === undefined) return -1;
    this.unlink(node); // baru saja dipakai: pindah ke depan
    this.pushFront(node);
    return node.val;
  }

  put(key: number, value: number): void {
    const existing = this.map.get(key);
    if (existing !== undefined) {
      existing.val = value;
      this.unlink(existing);
      this.pushFront(existing);
      return;
    }
    if (this.capacity <= 0) return;
    if (this.map.size === this.capacity) {
      const oldest = this.head.prev; // paling lama tidak dipakai
      this.unlink(oldest);
      this.map.delete(oldest.key);
    }
    const node = new LruNode(key, value);
    this.map.set(key, node);
    this.pushFront(node);
  }
}
