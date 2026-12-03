class ListNode:
    """Node linked list format LeetCode."""

    def __init__(self, val: int = 0, next: "ListNode | None" = None) -> None:
        self.val = val
        self.next = next


def build_list(values: list[int]) -> ListNode | None:
    """Bangun linked list dari list; list kosong menghasilkan None."""
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def list_to_array(head: ListNode | None) -> list[int]:
    """Baca nilai linked list menjadi list. Tidak untuk list yang memiliki siklus."""
    out: list[int] = []
    while head:
        out.append(head.val)
        head = head.next
    return out
