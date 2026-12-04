import random
import sys
from itertools import combinations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

min_max_split = load_snippet(__file__, "min_max_split").min_max_split


def brute(nums: list[int], k: int) -> int:
    n = len(nums)
    best = sum(nums)
    for parts in range(1, min(k, n) + 1):
        for cuts in combinations(range(1, n), parts - 1):
            bounds = [0, *cuts, n]
            worst = max(sum(nums[a:b]) for a, b in zip(bounds, bounds[1:], strict=False))
            best = min(best, worst)
    return best


def test_examples():
    assert min_max_split([7, 2, 5, 10, 8], 2) == 18
    assert min_max_split([1, 2, 3, 4, 5], 2) == 9
    assert min_max_split([1, 4, 4], 3) == 4


def test_edge_cases():
    assert min_max_split([], 3) == 0
    assert min_max_split([5], 1) == 5
    assert min_max_split([5], 4) == 5  # k lebih besar dari jumlah elemen
    assert min_max_split([3, 3, 3], 1) == 9
    assert min_max_split([0, 0, 0], 2) == 0


def test_large_values():
    big = 10**15
    assert min_max_split([big, big, big, big], 2) == 2 * big


def test_random_vs_brute_force():
    rng = random.Random(31)
    for _ in range(400):
        nums = [rng.randint(0, 9) for _ in range(rng.randint(1, 8))]
        k = rng.randint(1, 5)
        assert min_max_split(nums, k) == brute(nums, k)
