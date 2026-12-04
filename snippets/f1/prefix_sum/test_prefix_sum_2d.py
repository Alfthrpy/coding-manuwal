import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "prefix_sum_2d")
build_prefix_2d, region_sum = mod.build_prefix_2d, mod.region_sum


def test_examples():
    m = [[3, 0, 1, 4, 2], [5, 6, 3, 2, 1], [1, 2, 0, 1, 5], [4, 1, 0, 1, 7], [1, 0, 3, 0, 5]]
    p = build_prefix_2d(m)
    assert region_sum(p, 2, 1, 4, 3) == 8
    assert region_sum(p, 1, 1, 2, 2) == 11
    assert region_sum(p, 1, 2, 2, 4) == 12


def test_edge_cases():
    assert build_prefix_2d([]) == [[0]]
    p = build_prefix_2d([[7]])
    assert region_sum(p, 0, 0, 0, 0) == 7
    p = build_prefix_2d([[-1, -2], [-3, -4]])
    assert region_sum(p, 0, 0, 1, 1) == -10


def test_random_vs_brute_force():
    rng = random.Random(9)
    for _ in range(200):
        rows, cols = rng.randint(1, 6), rng.randint(1, 6)
        m = [[rng.randint(-9, 9) for _ in range(cols)] for _ in range(rows)]
        p = build_prefix_2d(m)
        r1 = rng.randrange(rows)
        r2 = rng.randrange(r1, rows)
        c1 = rng.randrange(cols)
        c2 = rng.randrange(c1, cols)
        expected = sum(m[r][c] for r in range(r1, r2 + 1) for c in range(c1, c2 + 1))
        assert region_sum(p, r1, c1, r2, c2) == expected
