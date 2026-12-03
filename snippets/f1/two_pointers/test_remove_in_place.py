import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

remove_in_place = load_snippet(__file__, "remove_in_place").remove_in_place


def run(nums, val):
    arr = list(nums)
    k = remove_in_place(arr, val)
    return k, arr[:k]


def test_examples():
    assert run([3, 2, 2, 3], 3) == (2, [2, 2])
    assert run([0, 1, 2, 2, 3, 0, 4, 2], 2) == (5, [0, 1, 3, 0, 4])


def test_edge_cases():
    assert run([], 1) == (0, [])
    assert run([1], 1) == (0, [])
    assert run([1], 2) == (1, [1])
    assert run([4, 4, 4], 4) == (0, [])
    assert run([-1, -1, 5], -1) == (1, [5])
    assert run([10**18, 1], 1) == (1, [10**18])


def test_random():
    rng = random.Random(3)
    for _ in range(300):
        nums = [rng.randint(-3, 3) for _ in range(rng.randint(0, 12))]
        val = rng.randint(-3, 3)
        kept = [x for x in nums if x != val]
        assert run(nums, val) == (len(kept), kept)
