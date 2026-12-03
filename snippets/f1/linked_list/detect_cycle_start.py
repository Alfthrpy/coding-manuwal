class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None) -> None:
        self.val = val
        self.next = next


def detect_cycle_start(head: ListNode | None) -> ListNode | None:
    """Node awal siklus, atau None bila tanpa siklus (Floyd). O(n) waktu, O(1) memori."""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next  # satu langkah
        fast = fast.next.next  # dua langkah
        if slow is fast:  # bertemu di dalam siklus
            slow = head  # reset salah satu ke head, lalu jalan sama cepat
            while slow is not fast:
                slow = slow.next
                fast = fast.next
            return slow  # bertemu lagi tepat di awal siklus
    return None
