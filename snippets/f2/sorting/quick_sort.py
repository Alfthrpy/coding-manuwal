import random


def quick_sort(nums: list[int]) -> None:
    """Quick sort in-place: pivot acak + partisi 3 arah (aman untuk banyak duplikat)."""

    def sort(lo: int, hi: int) -> None:  # mengurutkan nums[lo:hi]
        while hi - lo > 1:
            pivot = nums[random.randrange(lo, hi)]
            # [lo, lt) < pivot, [lt, i) == pivot, [i, gt) belum diperiksa, [gt, hi) > pivot
            lt, i, gt = lo, lo, hi
            while i < gt:
                if nums[i] < pivot:
                    nums[lt], nums[i] = nums[i], nums[lt]
                    lt += 1
                    i += 1
                elif nums[i] > pivot:
                    gt -= 1
                    nums[i], nums[gt] = nums[gt], nums[i]
                else:
                    i += 1
            # rekursi ke sisi yang lebih kecil, sisi besar dilanjutkan di loop: stack O(log n)
            if lt - lo < hi - gt:
                sort(lo, lt)
                lo = gt
            else:
                sort(gt, hi)
                hi = lt

    sort(0, len(nums))
