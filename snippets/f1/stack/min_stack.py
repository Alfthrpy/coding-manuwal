class MinStack:
    """Stack dengan get_min() O(1). Tiap elemen menyimpan juga minimum sampai elemen itu."""

    def __init__(self) -> None:
        self._items: list[tuple[int, int]] = []  # (nilai, minimum dari dasar sampai nilai ini)

    def push(self, x: int) -> None:
        low = min(x, self._items[-1][1]) if self._items else x
        self._items.append((x, low))

    def pop(self) -> int:
        return self._items.pop()[0]  # IndexError bila kosong

    def top(self) -> int:
        return self._items[-1][0]  # IndexError bila kosong

    def get_min(self) -> int:
        return self._items[-1][1]  # IndexError bila kosong

    def __len__(self) -> int:
        return len(self._items)
