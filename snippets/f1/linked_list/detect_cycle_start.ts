class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

export function detectCycleStart(head: ListNode | null): ListNode | null {
  // Node tempat siklus dimulai, atau null bila tidak ada siklus (Floyd). O(n) waktu, O(1) memori.
  let slow = head;
  let fast = head;
  while (fast !== null && fast.next !== null) {
    slow = slow!.next; // satu langkah
    fast = fast.next.next; // dua langkah
    if (slow === fast) {
      // bertemu di dalam siklus
      slow = head; // reset salah satu ke head, lalu jalan sama cepat
      while (slow !== fast) {
        slow = slow!.next;
        fast = fast!.next;
      }
      return slow; // bertemu lagi tepat di awal siklus
    }
  }
  return null;
}
