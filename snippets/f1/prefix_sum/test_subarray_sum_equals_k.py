import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

subarray_sum_equals_k = load_snippet(__file__, "subarray_sum_equals_k").subarray_sum_equals_k


def test_examples():
    assert subarray_sum_equals_k([1, 1, 1], 2) == 2
    assert subarray_sum_equals_k([1, 2, 3], 3) == 2


def test_edge_cases():
    assert subarray_sum_equals_k([], 0) == 0
    assert subarray_sum_equals_k([5], 5) == 1
    assert subarray_sum_equals_k([0, 0, 0], 0) == 6
    assert subarray_sum_equals_k([1, -1, 0], 0) == 3
    assert subarray_sum_equals_k([-1, -1, 1], 0) == 1
    assert subarray_sum_equals_k([10**15, -(10**15)], 0) == 1


def test_random_vs_brute_force():
    rng = random.Random(6)
    for _ in range(400):
        nums = [rng.randint(-4, 4) for _ in range(rng.randint(0, 10))]
        k = rng.randint(-6, 6)
        expected = sum(
            1 for i in range(len(nums)) for j in range(i, len(nums)) if sum(nums[i : j + 1]) == k
        )
        assert subarray_sum_equals_k(nums, k) == expected
