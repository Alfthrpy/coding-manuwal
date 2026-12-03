import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

spiral_order = load_snippet(__file__, "spiral_order").spiral_order


def brute(matrix):
    # ambil baris pertama, buang, putar sisanya berlawanan jarum jam
    out = []
    m = [list(r) for r in matrix]
    while m and m[0]:
        out += m.pop(0)
        m = [list(r) for r in zip(*m, strict=True)][::-1]
    return out


def test_examples():
    assert spiral_order([[1, 2, 3], [4, 5, 6], [7, 8, 9]]) == [1, 2, 3, 6, 9, 8, 7, 4, 5]
    assert spiral_order([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]]) == [
        1, 2, 3, 4, 8, 12, 11, 10, 9, 5, 6, 7,
    ]  # fmt: skip


def test_edge_cases():
    assert spiral_order([]) == []
    assert spiral_order([[]]) == []
    assert spiral_order([[5]]) == [5]
    assert spiral_order([[1, 2, 3]]) == [1, 2, 3]
    assert spiral_order([[1], [2], [3]]) == [1, 2, 3]
    assert spiral_order([[1, 2], [3, 4]]) == [1, 2, 4, 3]


def test_random_vs_brute_force():
    rng = random.Random(5)
    for _ in range(300):
        r, c = rng.randint(1, 6), rng.randint(1, 6)
        m = [[rng.randint(0, 99) for _ in range(c)] for _ in range(r)]
        assert spiral_order(m) == brute(m)
