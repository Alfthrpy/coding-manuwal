import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

first_true = load_snippet(__file__, "first_true").first_true


def test_examples():
    assert first_true(0, 10, lambda x: x >= 7) == 7
    assert first_true(0, 10, lambda x: x * x >= 50) == 8


def test_edge_cases():
    assert first_true(0, 0, lambda x: True) == 0  # rentang kosong
    assert first_true(0, 5, lambda x: True) == 0  # semua True
    assert first_true(0, 5, lambda x: False) == 5  # tidak ada True -> hi
    assert first_true(3, 4, lambda x: True) == 3  # satu elemen
    assert first_true(3, 4, lambda x: False) == 4


def test_negative_and_large_ranges():
    assert first_true(-100, 100, lambda x: x >= -7) == -7
    big = 10**18
    assert first_true(0, big, lambda x: x >= big // 3) == big // 3


def test_counts_calls_logarithmically():
    calls = 0

    def pred(x: int) -> bool:
        nonlocal calls
        calls += 1
        return x >= 123_456

    assert first_true(0, 10**6, pred) == 123_456
    assert calls <= 21  # ceil(log2(10^6)) + 1


def test_random_vs_linear_scan():
    rng = random.Random(2)
    for _ in range(500):
        lo = rng.randint(-10, 10)
        hi = lo + rng.randint(0, 20)
        cut = rng.randint(lo - 2, hi + 2)
        expected = min(max(cut, lo), hi)
        assert first_true(lo, hi, lambda x, c=cut: x >= c) == expected
