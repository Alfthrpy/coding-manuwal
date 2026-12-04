class _Node:
    def __init__(self, key: int = 0, val: int = 0) -> None:
        self.key = key
        self.val = val
        self.prev: _Node = self
        self.next: _Node = self


class LRUCache:
    """Cache dengan kapasitas tetap; yang paling lama tidak dipakai dibuang. get dan put O(1)."""

    def __init__(self, capacity: int) -> None:
        self.capacity = capacity
        self.map: dict[int, _Node] = {}
        self.head = _Node()  # node bayangan; head.next = paling baru, head.prev = paling lama
        self.head.prev = self.head.next = self.head

    def _unlink(self, node: _Node) -> None:
        node.prev.next = node.next
        node.next.prev = node.prev

    def _push_front(self, node: _Node) -> None:
        node.next = self.head.next
        node.prev = self.head
        self.head.next.prev = node
        self.head.next = node

    def get(self, key: int) -> int:
        node = self.map.get(key)
        if node is None:
            return -1
        self._unlink(node)  # baru saja dipakai: pindah ke depan
        self._push_front(node)
        return node.val

    def put(self, key: int, value: int) -> None:
        node = self.map.get(key)
        if node is not None:
            node.val = value
            self._unlink(node)
            self._push_front(node)
            return
        if self.capacity <= 0:
            return
        if len(self.map) == self.capacity:
            oldest = self.head.prev  # paling lama tidak dipakai
            self._unlink(oldest)
            del self.map[oldest.key]
        node = _Node(key, value)
        self.map[key] = node
        self._push_front(node)
