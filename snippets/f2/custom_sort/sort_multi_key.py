from collections import Counter


def sort_multi_key(nums: list[int]) -> list[int]:
    """Urutkan berdasarkan frekuensi NAIK; frekuensi sama -> nilai TURUN (LeetCode 1636)."""
    freq = Counter(nums)
    # key berupa tuple: dibandingkan elemen pertama dulu, seri baru ke elemen kedua.
    # Untuk "turun" pada angka, cukup beri tanda minus.
    return sorted(nums, key=lambda x: (freq[x], -x))
