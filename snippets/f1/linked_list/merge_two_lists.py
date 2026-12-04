class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None) -> None:
        self.val = val
        self.next = next


def merge_two_lists(a: ListNode | None, b: ListNode | None) -> ListNode | None:
    """Gabungkan dua linked list terurut naik menjadi satu terurut. O(n + m), stabil."""
    dummy = ListNode()  # node bayangan: tidak perlu kasus khusus untuk head
    tail = dummy
    while a and b:
        if b.val < a.val:
            tail.next, b = b, b.next
        else:  # sama nilainya: ambil dari a dulu supaya stabil
            tail.next, a = a, a.next
        tail = tail.next
    tail.next = a or b  # sisa salah satu list langsung disambung
    return dummy.next
