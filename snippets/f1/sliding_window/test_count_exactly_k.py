import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

count_exactly_k = load_snippet(__file__, "count_exactly_k").count_exactly_k


def brute(nums, k):
    return sum(
        1 for i in range(len(nums)) for j in range(i, len(nums)) if len(set(nums[i : j + 1])) == k
    )


def test_examples():
    assert count_exactly_k([1, 2, 1, 2, 3], 2) == 7
    assert count_exactly_k([1, 2, 1, 3, 4], 3) == 3


def test_edge_cases():
    assert count_exactly_k([], 1) == 0
    assert count_exactly_k([1], 1) == 1
    assert count_exactly_k([1, 1, 1], 1) == 6
    assert count_exactly_k([1, 2, 3], 5) == 0
    assert count_exactly_k([1, 2], 0) == 0


def test_random_vs_brute_force():
    rng = random.Random(44)
    for _ in range(400):
        nums = [rng.randint(1, 4) for _ in range(rng.randint(0, 10))]
        k = rng.randint(0, 5)
        assert count_exactly_k(nums, k) == brute(nums, k)
