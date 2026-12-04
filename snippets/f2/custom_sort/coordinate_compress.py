def coordinate_compress(values: list[int]) -> list[int]:
    """Ganti tiap nilai dengan peringkatnya (0-based) di antara nilai unik terurut.

    [100, 5, 5, 1000] -> [1, 0, 0, 2]. Urutan relatif tetap, angka jadi kecil (0..k-1).
    """
    rank = {v: i for i, v in enumerate(sorted(set(values)))}
    return [rank[v] for v in values]
