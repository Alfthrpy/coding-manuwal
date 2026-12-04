import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

coordinate_compress = load_snippet(__file__, "coordinate_compress").coordinate_compress


def test_examples():
    assert coordinate_compress([100, 5, 5, 1000]) == [1, 0, 0, 2]
    assert coordinate_compress([3, 1, 2]) == [2, 0, 1]


def test_edge_cases():
    assert coordinate_compress([]) == []
    assert coordinate_compress([42]) == [0]
    assert coordinate_compress([7, 7, 7]) == [0, 0, 0]
    assert coordinate_compress([1, 2, 3]) == [0, 1, 2]
    assert coordinate_compress([3, 2, 1]) == [2, 1, 0]


def test_negative_and_large():
    assert coordinate_compress([-5, 10**18, 0, -5]) == [0, 2, 1, 0]
    assert coordinate_compress([10, 9, 100]) == [1, 0, 2]  # bukan urut string


def test_random_preserves_order():
    rng = random.Random(8)
    for _ in range(300):
        vals = [rng.randint(-50, 50) for _ in range(rng.randint(0, 20))]
        out = coordinate_compress(vals)
        assert len(out) == len(vals)
        assert set(out) == set(range(len(set(vals))))
        for i in range(len(vals)):
            for j in range(len(vals)):
                assert (vals[i] < vals[j]) == (out[i] < out[j])
                assert (vals[i] == vals[j]) == (out[i] == out[j])
