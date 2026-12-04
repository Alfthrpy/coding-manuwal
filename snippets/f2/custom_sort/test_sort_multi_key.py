import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

sort_multi_key = load_snippet(__file__, "sort_multi_key").sort_multi_key


def test_examples():
    assert sort_multi_key([1, 1, 2, 2, 2, 3]) == [3, 1, 1, 2, 2, 2]
    assert sort_multi_key([2, 3, 1, 3, 2]) == [1, 3, 3, 2, 2]
    assert sort_multi_key([-1, 1, -6, 4, 5, -6, 1, 4, 1]) == [5, -1, 4, 4, -6, -6, 1, 1, 1]


def test_edge_cases():
    assert sort_multi_key([]) == []
    assert sort_multi_key([7]) == [7]
    assert sort_multi_key([4, 4, 4]) == [4, 4, 4]
    assert sort_multi_key([1, 2, 3]) == [3, 2, 1]  # semua frekuensi 1 -> nilai turun


def test_large_values():
    big = 10**18
    assert sort_multi_key([big, -big, big]) == [-big, big, big]


def test_input_not_mutated():
    nums = [2, 3, 1, 3, 2]
    sort_multi_key(nums)
    assert nums == [2, 3, 1, 3, 2]


def test_random_vs_definition():
    rng = random.Random(4)
    for _ in range(300):
        nums = [rng.randint(-4, 4) for _ in range(rng.randint(0, 15))]
        got = sort_multi_key(nums)
        assert sorted(got) == sorted(nums)
        freq = {x: nums.count(x) for x in nums}
        for a, b in zip(got, got[1:], strict=False):
            assert (freq[a], -a) <= (freq[b], -b)
