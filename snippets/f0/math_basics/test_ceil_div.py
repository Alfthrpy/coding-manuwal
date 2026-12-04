import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

ceil_div = load_snippet(__file__, "ceil_div").ceil_div


def test_examples():
    assert ceil_div(7, 2) == 4
    assert ceil_div(6, 2) == 3
    assert ceil_div(-7, 2) == -3
    assert ceil_div(7, -2) == -3
    assert ceil_div(-7, -2) == 4
    assert -7 // 2 == -4  # floor, bukan trunc


def test_edges():
    assert ceil_div(0, 5) == 0
    assert ceil_div(1, 10**18) == 1
    assert ceil_div(10**18 + 1, 10**9) == 10**9 + 1


def test_vs_math_ceil_small():
    for a in range(-30, 31):
        for b in [x for x in range(-7, 8) if x != 0]:
            assert ceil_div(a, b) == math.ceil(a / b)
