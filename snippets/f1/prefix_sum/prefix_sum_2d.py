def build_prefix_2d(matrix: list[list[int]]) -> list[list[int]]:
    """p[i][j] = jumlah sel di baris 0..i-1 dan kolom 0..j-1; ukuran (m+1) x (n+1)."""
    m = len(matrix)
    n = len(matrix[0]) if m else 0
    p = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m):
        for j in range(n):
            # inklusi-eksklusi: atas + kiri - kiri-atas (terhitung dua kali) + sel ini
            p[i + 1][j + 1] = p[i][j + 1] + p[i + 1][j] - p[i][j] + matrix[i][j]
    return p


def region_sum(p: list[list[int]], r1: int, c1: int, r2: int, c2: int) -> int:
    """Jumlah sel di persegi panjang (r1, c1) sampai (r2, c2), inklusif, dalam O(1)."""
    return p[r2 + 1][c2 + 1] - p[r1][c2 + 1] - p[r2 + 1][c1] + p[r1][c1]
