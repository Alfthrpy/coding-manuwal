import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

search_rotated = load_snippet(__file__, "search_rotated").search_rotated


def test_examples():
    assert search_rotated([4, 5, 6, 7, 0, 1, 2], 0) == 4
    assert search_rotated([4, 5, 6, 7, 0, 1, 2], 3) == -1
    assert search_rotated([1], 0) == -1


def test_edge_cases():
    assert search_rotated([], 1) == -1
    assert search_rotated([1], 1) == 0
    assert search_rotated([1, 3], 3) == 1
    assert search_rotated([3, 1], 1) == 1
    assert search_rotated([3, 1], 3) == 0
    assert search_rotated([1, 2, 3, 4], 3) == 2  # tidak diputar (rotasi 0)


def test_negative_and_large():
    nums = [5, 10**18, -(10**18), -3, 0]
    for i, x in enumerate(nums):
        assert search_rotated(nums, x) == i
    assert search_rotated(nums, 1) == -1


def test_random_vs_index():
    rng = random.Random(15)
    for _ in range(500):
        n = rng.randint(1, 12)
        base = sorted(rng.sample(range(-20, 21), n))
        k = rng.randint(0, n - 1)
        nums = base[k:] + base[:k]
        for target in range(-22, 23):
            expected = nums.index(target) if target in nums else -1
            assert search_rotated(nums, target) == expected
