import itertools
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

largest_number = load_snippet(__file__, "largest_number_comparator").largest_number


def brute(nums: list[int]) -> str:
    if not nums:
        return ""
    best = max("".join(map(str, p)) for p in itertools.permutations(nums))
    return "0" if best[0] == "0" else best


def test_examples():
    assert largest_number([10, 2]) == "210"
    assert largest_number([3, 30, 34, 5, 9]) == "9534330"


def test_edge_cases():
    assert largest_number([]) == ""
    assert largest_number([1]) == "1"
    assert largest_number([0, 0, 0]) == "0"
    assert largest_number([0]) == "0"
    assert largest_number([20, 1]) == "201"
    assert largest_number([121, 12]) == "12121"  # "12121" > "12112"


def test_large_values():
    assert largest_number([10**9, 10**9 - 1]) == "9999999991000000000"


def test_input_not_mutated():
    nums = [10, 2]
    largest_number(nums)
    assert nums == [10, 2]


def test_random_vs_brute_force():
    rng = random.Random(9)
    for _ in range(300):
        nums = [
            rng.choice([0, 1, 2, 3, 9, 10, 12, 30, 34, 121, 128]) for _ in range(rng.randint(0, 6))
        ]
        assert largest_number(nums) == brute(nums)
