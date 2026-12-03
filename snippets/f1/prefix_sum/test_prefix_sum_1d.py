import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

mod = load_snippet(__file__, "prefix_sum_1d")
build_prefix, range_sum = mod.build_prefix, mod.range_sum


def test_examples():
    p = build_prefix([-2, 0, 3, -5, 2, -1])
    assert p == [0, -2, -2, 1, -4, -2, -3]
    assert range_sum(p, 0, 2) == 1
    assert range_sum(p, 2, 5) == -1
    assert range_sum(p, 0, 5) == -3


def test_edge_cases():
    assert build_prefix([]) == [0]
    p = build_prefix([5])
    assert range_sum(p, 0, 0) == 5
    big = 10**15
    p = build_prefix([big, big, -big])
    assert range_sum(p, 0, 2) == big


def test_random_vs_brute_force():
    rng = random.Random(4)
    for _ in range(300):
        nums = [rng.randint(-9, 9) for _ in range(rng.randint(1, 10))]
        p = build_prefix(nums)
        left = rng.randrange(len(nums))
        right = rng.randrange(left, len(nums))
        assert range_sum(p, left, right) == sum(nums[left : right + 1])
