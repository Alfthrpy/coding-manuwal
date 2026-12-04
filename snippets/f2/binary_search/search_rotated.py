def search_rotated(nums: list[int], target: int) -> int:
    """Cari target di array terurut yang diputar (nilai unik). Mengembalikan indeks atau -1.

    Dua tahap, keduanya "indeks pertama yang predikatnya True":
    1) pivot = indeks pertama dengan nums[i] <= nums[-1] (titik awal urutan asli),
    2) binary search biasa pada array "virtual" nums[(i + pivot) % n] yang sudah terurut.
    """
    n = len(nums)
    if n == 0:
        return -1
    last = nums[-1]
    lo, hi = 0, n - 1  # pred(n - 1) pasti True, jadi pivot ada di [0, n - 1]
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] <= last:
            hi = mid
        else:
            lo = mid + 1
    pivot = lo

    lo, hi = 0, n
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if nums[(mid + pivot) % n] >= target:
            hi = mid
        else:
            lo = mid + 1
    if lo < n and nums[(lo + pivot) % n] == target:
        return (lo + pivot) % n
    return -1
