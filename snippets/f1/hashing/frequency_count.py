def frequency_count(items: list[str]) -> dict[str, int]:
    """Berapa kali tiap item muncul. O(n) rata-rata."""
    count: dict[str, int] = {}
    for x in items:
        count[x] = count.get(x, 0) + 1
    return count
