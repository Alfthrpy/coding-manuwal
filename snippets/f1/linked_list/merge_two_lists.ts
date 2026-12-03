class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function mergeTwoLists(a: ListNode | null, b: ListNode | null): ListNode | null {
  // Gabungkan dua linked list terurut naik menjadi satu terurut. O(n + m), stabil.
  const dummy = new ListNode(); // node bayangan: tidak perlu kasus khusus untuk head
  let tail = dummy;
  while (a !== null && b !== null) {
    if (b.val < a.val) {
      tail.next = b;
      b = b.next;
    } else {
      // sama nilainya: ambil dari a dulu supaya stabil
      tail.next = a;
      a = a.next;
    }
    tail = tail.next;
  }
  tail.next = a ?? b; // sisa salah satu list langsung disambung
  return dummy.next;
}
