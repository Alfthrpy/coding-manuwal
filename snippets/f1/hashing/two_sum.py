def two_sum(nums: list[int], target: int) -> tuple[int, int] | None:
    """Indeks (i, j), i < j, dengan nums[i] + nums[j] == target. O(n) rata-rata."""
    seen: dict[int, int] = {}  # nilai -> indeks terakhir yang terlihat
    for j, x in enumerate(nums):
        i = seen.get(target - x)  # complement lookup
        if i is not None:
            return i, j
        seen[x] = j  # simpan SETELAH dicek, supaya elemen tidak dipasangkan dengan dirinya sendiri
    return None
