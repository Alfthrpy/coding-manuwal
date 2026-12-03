import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

range_add = load_snippet(__file__, "difference_array").range_add


def test_examples():
    assert range_add([0] * 5, [(1, 3, 2), (2, 4, 3), (0, 2, -2)]) == [-2, 0, 3, 5, 3]
    assert range_add([1, 2, 3], [(0, 2, 10)]) == [11, 12, 13]


def test_edge_cases():
    assert range_add([], []) == []
    assert range_add([4], []) == [4]
    assert range_add([4], [(0, 0, 3)]) == [7]
    assert range_add([0, 0], [(1, 1, 5), (1, 1, -5)]) == [0, 0]  # update di batas kanan
    assert range_add([0, 0], [(0, 1, 10**15)]) == [10**15, 10**15]


def test_random_vs_brute_force():
    rng = random.Random(13)
    for _ in range(300):
        n = rng.randint(1, 10)
        nums = [rng.randint(-5, 5) for _ in range(n)]
        updates = []
        for _ in range(rng.randint(0, 6)):
            left = rng.randrange(n)
            updates.append((left, rng.randrange(left, n), rng.randint(-5, 5)))
        expected = list(nums)
        for left, right, delta in updates:
            for i in range(left, right + 1):
                expected[i] += delta
        assert range_add(nums, updates) == expected
