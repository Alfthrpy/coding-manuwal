import itertools
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

dutch_flag = load_snippet(__file__, "dutch_flag").dutch_flag


def run(nums):
    arr = list(nums)
    dutch_flag(arr)
    return arr


def test_examples():
    assert run([2, 0, 2, 1, 1, 0]) == [0, 0, 1, 1, 2, 2]
    assert run([2, 0, 1]) == [0, 1, 2]


def test_edge_cases():
    assert run([]) == []
    assert run([1]) == [1]
    assert run([2, 2, 2]) == [2, 2, 2]
    assert run([2, 1, 0]) == [0, 1, 2]
    assert run([0, 1, 2]) == [0, 1, 2]


def test_all_combinations_up_to_length_7():
    for n in range(8):
        for nums in itertools.product(range(3), repeat=n):
            assert run(nums) == sorted(nums)
