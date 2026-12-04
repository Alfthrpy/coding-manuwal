def subarray_sum_equals_k(nums: list[int], k: int) -> int:
    """Banyak subarray kontigu dengan jumlah k. Boleh ada angka negatif. O(n) rata-rata."""
    seen = {0: 1}  # prefix sum -> berapa kali muncul; prefix kosong = 0
    total = 0
    count = 0
    for x in nums:
        total += x
        count += seen.get(total - k, 0)  # prefix lama yang selisihnya k
        seen[total] = seen.get(total, 0) + 1
    return count
