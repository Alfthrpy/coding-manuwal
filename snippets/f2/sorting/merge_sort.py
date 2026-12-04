def merge_sort(nums: list[int]) -> list[int]:
    """Merge sort stabil. Mengembalikan list baru yang terurut naik; input tidak diubah."""
    if len(nums) <= 1:
        return nums[:]
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])

    merged: list[int] = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:  # <= (bukan <) menjaga stabilitas: yang sama, kiri duluan
            merged.append(left[i])
            i += 1
        else:
            merged.append(right[j])
            j += 1
    merged.extend(left[i:])
    merged.extend(right[j:])
    return merged
