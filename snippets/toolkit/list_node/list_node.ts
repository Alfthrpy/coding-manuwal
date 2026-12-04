export class ListNode {
  // Node linked list format LeetCode.
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function buildList(values: number[]): ListNode | null {
  // Bangun linked list dari array; array kosong menghasilkan null.
  const dummy = new ListNode();
  let tail = dummy;
  for (const v of values) {
    tail.next = new ListNode(v);
    tail = tail.next;
  }
  return dummy.next;
}

export function listToArray(head: ListNode | null): number[] {
  // Baca nilai linked list menjadi array. Tidak untuk list yang memiliki siklus.
  const out: number[] = [];
  for (let node = head; node !== null; node = node.next) out.push(node.val);
  return out;
}
