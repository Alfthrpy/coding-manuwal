def spiral_order(matrix: list[list[int]]) -> list[int]:
    """Elemen matrix dalam urutan spiral searah jarum jam. O(m*n) waktu."""
    if not matrix or not matrix[0]:
        return []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    result: list[int] = []
    while top <= bottom and left <= right:
        for c in range(left, right + 1):  # kiri -> kanan
            result.append(matrix[top][c])
        for r in range(top + 1, bottom + 1):  # atas -> bawah
            result.append(matrix[r][right])
        if top < bottom and left < right:  # hindari membaca baris/kolom yang sama dua kali
            for c in range(right - 1, left - 1, -1):  # kanan -> kiri
                result.append(matrix[bottom][c])
            for r in range(bottom - 1, top, -1):  # bawah -> atas
                result.append(matrix[r][left])
        top += 1
        bottom -= 1
        left += 1
        right -= 1
    return result
