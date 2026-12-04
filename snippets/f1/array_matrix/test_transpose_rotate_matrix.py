import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

rotate = load_snippet(__file__, "transpose_rotate_matrix").transpose_rotate_matrix


def rotated(m):
    a = [list(r) for r in m]
    rotate(a)
    return a


def test_examples():
    assert rotated([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [[7, 4, 1], [8, 5, 2], [9, 6, 3]]
    assert rotated([[1, 2], [3, 4]]) == [[3, 1], [4, 2]]


def test_edge_cases():
    assert rotated([]) == []
    assert rotated([[1]]) == [[1]]


def test_random_vs_zip():
    rng = random.Random(3)
    for _ in range(200):
        n = rng.randint(1, 7)
        m = [[rng.randint(0, 99) for _ in range(n)] for _ in range(n)]
        # rumus rotasi 90 searah jarum jam
        expected = [list(row) for row in zip(*m[::-1], strict=True)]
        assert rotated(m) == expected
        a = m
        for _ in range(4):  # empat kali putar = semula
            a = rotated(a)
        assert a == m
