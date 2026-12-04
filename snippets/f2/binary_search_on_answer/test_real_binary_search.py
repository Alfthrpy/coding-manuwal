import math
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

real_binary_search = load_snippet(__file__, "real_binary_search").real_binary_search


def test_examples():
    assert math.isclose(real_binary_search(0, 2, lambda x: x * x >= 2), math.sqrt(2), rel_tol=1e-12)
    assert math.isclose(real_binary_search(0, 10, lambda x: x**3 >= 27), 3.0, rel_tol=1e-12)


def test_edge_cases():
    assert abs(real_binary_search(0, 1, lambda x: True)) < 1e-12  # semua True: mendekati batas kiri
    assert real_binary_search(5, 5, lambda x: True) == 5.0  # rentang kosong
    assert math.isclose(real_binary_search(0, 1, lambda x: x >= 1), 1.0)


def test_negative_and_large():
    assert math.isclose(real_binary_search(-10, 10, lambda x: x >= -2.5), -2.5, rel_tol=1e-12)
    assert math.isclose(real_binary_search(0, 1e18, lambda x: x >= 1e17), 1e17, rel_tol=1e-12)


def test_always_terminates_with_tiny_range():
    # versi `while hi - lo > eps` dengan eps terlalu kecil bisa macet; iterasi tetap tidak
    assert real_binary_search(1.0, 1.0 + 1e-15, lambda x: x >= 1.0 + 5e-16) >= 1.0


def test_random_sqrt():
    rng = random.Random(77)
    for _ in range(300):
        v = rng.uniform(0, 1e6)
        got = real_binary_search(0, max(1.0, v), lambda x, t=v: x * x >= t)
        assert math.isclose(got, math.sqrt(v), rel_tol=1e-9, abs_tol=1e-12)
