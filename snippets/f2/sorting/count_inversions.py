def count_inversions(nums: list[int]) -> int:
    """Jumlah pasangan (i, j) dengan i < j dan nums[i] > nums[j]. Merge sort, O(n log n)."""
    arr = nums[:]  # input tidak diubah
    buf = [0] * len(arr)

    def sort(lo: int, hi: int) -> int:  # mengurutkan arr[lo:hi], mengembalikan inversi di dalamnya
        if hi - lo <= 1:
            return 0
        mid = (lo + hi) // 2
        inv = sort(lo, mid) + sort(mid, hi)
        i, j, k = lo, mid, lo
        while i < mid and j < hi:
            if arr[i] <= arr[j]:  # sama besar bukan inversi, jadi ambil kiri
                buf[k] = arr[i]
                i += 1
            else:
                buf[k] = arr[j]
                j += 1
                inv += mid - i  # arr[j] lebih kecil dari SEMUA sisa kiri arr[i:mid]
            k += 1
        while i < mid:
            buf[k] = arr[i]
            i += 1
            k += 1
        while j < hi:
            buf[k] = arr[j]
            j += 1
            k += 1
        arr[lo:hi] = buf[lo:hi]
        return inv

    return sort(0, len(arr))
