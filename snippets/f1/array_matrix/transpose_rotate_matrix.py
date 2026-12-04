def transpose_rotate_matrix(matrix: list[list[int]]) -> None:
    """Putar matrix n x n sebesar 90 derajat searah jarum jam, in-place.

    Resep: transpose (tukar [i][j] dengan [j][i]), lalu balik tiap baris.
    """
    n = len(matrix)
    for i in range(n):
        for j in range(i + 1, n):  # hanya segitiga atas, supaya tidak ditukar dua kali
            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]
    for row in matrix:
        row.reverse()
