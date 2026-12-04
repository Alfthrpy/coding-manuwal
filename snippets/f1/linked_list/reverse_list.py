class ListNode:
    def __init__(self, val: int = 0, next: "ListNode | None" = None) -> None:
        self.val = val
        self.next = next


def reverse_list(head: ListNode | None) -> ListNode | None:
    """Balik linked list secara iteratif. O(n) waktu, O(1) memori. Mengembalikan head baru."""
    prev: ListNode | None = None
    curr = head
    while curr:
        nxt = curr.next  # simpan dulu sebelum tautannya diputus
        curr.next = prev  # balik arah panah
        prev = curr
        curr = nxt
    return prev  # saat curr habis, prev adalah node terakhir = head baru


def reverse_list_recursive(head: ListNode | None) -> ListNode | None:
    """Versi rekursif. O(n) waktu, O(n) memori (call stack)."""
    if head is None or head.next is None:
        return head
    new_head = reverse_list_recursive(head.next)  # sisa list sudah terbalik
    head.next.next = head  # node setelah head sekarang menunjuk balik ke head
    head.next = None
    return new_head
