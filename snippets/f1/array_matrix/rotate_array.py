def rotate_array(nums: list[int], k: int) -> None:
    """Geser nums ke kanan sebanyak k posisi, in-place, O(n) waktu dan O(1) memori."""
    n = len(nums)
    if n == 0:
        return
    k %= n  # k bisa lebih besar dari n

    def reverse(lo: int, hi: int) -> None:
        while lo < hi:
            nums[lo], nums[hi] = nums[hi], nums[lo]
            lo += 1
            hi -= 1

    reverse(0, n - 1)  # balik semuanya
    reverse(0, k - 1)  # balik k elemen pertama
    reverse(k, n - 1)  # balik sisanya
