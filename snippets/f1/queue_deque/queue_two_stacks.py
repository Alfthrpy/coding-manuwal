class QueueTwoStacks:
    """Antrean (FIFO) dari dua stack. push O(1); pop dan peek O(1) amortized."""

    def __init__(self) -> None:
        self._inbox: list[int] = []  # tempat push
        self._outbox: list[int] = []  # tempat pop; elemen terdepan ada di ujung

    def push(self, x: int) -> None:
        self._inbox.append(x)

    def _shift(self) -> None:
        if not self._outbox:  # pindahkan hanya saat outbox habis
            while self._inbox:
                self._outbox.append(self._inbox.pop())  # urutan terbalik = urutan antrean

    def pop(self) -> int:
        self._shift()
        return self._outbox.pop()  # IndexError bila kosong

    def peek(self) -> int:
        self._shift()
        return self._outbox[-1]  # IndexError bila kosong

    def empty(self) -> bool:
        return not self._inbox and not self._outbox
