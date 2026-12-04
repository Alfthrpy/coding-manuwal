import math
import random
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

fast_pow = load_snippet(__file__, "fast_pow").fast_pow


def test_examples():
    assert fast_pow(2.0, 10) == 1024.0
    assert math.isclose(fast_pow(2.1, 3), 9.261, rel_tol=1e-9)
    assert fast_pow(2.0, -2) == 0.25


def test_edge_cases():
    assert fast_pow(5.0, 0) == 1.0
    assert fast_pow(0.0, 0) == 1.0
    assert fast_pow(0.0, 5) == 0.0
    assert fast_pow(1.0, 2**31 - 1) == 1.0
    assert fast_pow(-1.0, 2**31 - 1) == -1.0
    assert fast_pow(-1.0, 2**31) == 1.0
    assert fast_pow(-2.0, 3) == -8.0


def test_large_exponent_and_negative_min():
    assert fast_pow(2.0, -(2**31)) == 0.0  # underflow ke 0, tidak error
    assert math.isclose(fast_pow(1.0000001, 2**20), 1.0000001**1048576, rel_tol=1e-9)


def test_zero_base_negative_exponent_raises():
    with pytest.raises(ZeroDivisionError):
        fast_pow(0.0, -1)


def test_random_vs_builtin():
    rng = random.Random(14)
    for _ in range(500):
        x = rng.uniform(-3, 3)
        n = rng.randint(-12, 12)
        if x == 0 and n < 0:
            continue
        assert math.isclose(fast_pow(x, n), x**n, rel_tol=1e-9, abs_tol=1e-12)
