def largest_rectangle(heights: list[int]) -> int:
    """Luas persegi panjang terbesar di histogram (lebar tiap batang 1). O(n)."""
    best = 0
    stack: list[int] = []  # indeks; tinggi naik dari bawah ke atas
    for i in range(len(heights) + 1):
        h = heights[i] if i < len(heights) else 0  # batang semu setinggi 0 memaksa semua di-pop
        while stack and heights[stack[-1]] >= h:
            height = heights[stack.pop()]
            left = stack[-1] if stack else -1  # batang lebih pendek terdekat di kiri
            best = max(best, height * (i - left - 1))  # lebar: di antara left dan i
        stack.append(i)
    return best
