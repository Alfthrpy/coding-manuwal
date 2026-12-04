class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function reverseList(head: ListNode | null): ListNode | null {
  // Balik linked list secara iteratif. O(n) waktu, O(1) memori. Mengembalikan head baru.
  let prev: ListNode | null = null;
  let curr = head;
  while (curr !== null) {
    const nxt: ListNode | null = curr.next; // simpan dulu sebelum tautannya diputus
    curr.next = prev; // balik arah panah
    prev = curr;
    curr = nxt;
  }
  return prev; // saat curr habis, prev adalah node terakhir = head baru
}

export function reverseListRecursive(head: ListNode | null): ListNode | null {
  // Versi rekursif. O(n) waktu, O(n) memori (call stack).
  if (head === null || head.next === null) return head;
  const newHead = reverseListRecursive(head.next); // sisa list sudah terbalik
  head.next.next = head; // node setelah head sekarang menunjuk balik ke head
  head.next = null;
  return newHead;
}
