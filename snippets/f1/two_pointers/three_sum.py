def three_sum(nums: list[int]) -> list[list[int]]:
    """Semua triplet unik [a, b, c] (a <= b <= c) dengan a + b + c == 0."""
    arr = sorted(nums)
    n = len(arr)
    result: list[list[int]] = []
    for i in range(n - 2):
        if arr[i] > 0:
            break  # sisanya pasti positif semua
        if i > 0 and arr[i] == arr[i - 1]:
            continue  # lewati nilai pertama yang sama
        left, right = i + 1, n - 1
        while left < right:
            total = arr[i] + arr[left] + arr[right]
            if total < 0:
                left += 1
            elif total > 0:
                right -= 1
            else:
                result.append([arr[i], arr[left], arr[right]])
                left += 1
                right -= 1
                while left < right and arr[left] == arr[left - 1]:
                    left += 1  # lewati duplikat
                while left < right and arr[right] == arr[right + 1]:
                    right -= 1
    return result
