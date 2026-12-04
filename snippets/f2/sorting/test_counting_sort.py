import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

counting_sort = load_snippet(__file__, "counting_sort").counting_sort


def test_examples():
    assert counting_sort([4, 2, 2, 8, 3, 3, 1]) == [1, 2, 2, 3, 3, 4, 8]
    assert counting_sort([0, 1, 0, 1, 0]) == [0, 0, 0, 1, 1]


def test_edge_cases():
    assert counting_sort([]) == []
    assert counting_sort([9]) == [9]
    assert counting_sort([3, 3, 3]) == [3, 3, 3]
    assert counting_sort([1, 2, 3]) == [1, 2, 3]
    assert counting_sort([3, 2, 1]) == [1, 2, 3]


def test_negative_and_offset():
    assert counting_sort([-3, 0, -3, 2, -1]) == [-3, -3, -1, 0, 2]
    # nilai besar tapi rentang kecil: tetap murah berkat offset
    big = 10**15
    assert counting_sort([big + 2, big, big + 1, big]) == [big, big, big + 1, big + 2]


def test_input_not_mutated():
    nums = [3, 1, 2]
    counting_sort(nums)
    assert nums == [3, 1, 2]


def test_random_vs_builtin():
    rng = random.Random(3)
    for _ in range(300):
        nums = [rng.randint(-15, 15) for _ in range(rng.randint(0, 40))]
        assert counting_sort(nums) == sorted(nums)
