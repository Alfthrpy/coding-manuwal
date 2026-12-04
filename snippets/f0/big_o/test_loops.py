import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "loops")


def test_sum_list():
    assert m.sum_list([]) == 0
    assert m.sum_list([5]) == 5
    assert m.sum_list([1, -2, 3]) == 2
    assert m.sum_list([10**15, 10**15]) == 2 * 10**15


def test_count_equal_pairs():
    assert m.count_equal_pairs([]) == 0
    assert m.count_equal_pairs([1]) == 0
    assert m.count_equal_pairs([1, 2, 3]) == 0
    assert m.count_equal_pairs([7, 7, 7]) == 3
    assert m.count_equal_pairs([1, 1, 2, 2, 1]) == 4


def test_count_halvings():
    assert m.count_halvings(1) == 0
    assert m.count_halvings(2) == 1
    assert m.count_halvings(1000) == 9
    for n in range(1, 2000):
        assert m.count_halvings(n) == math.floor(math.log2(n))
