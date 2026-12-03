import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from conftest import load_snippet  # noqa: E402

add = load_snippet(__file__, "add").add


def test_basic():
    assert add(2, 3) == 5


def test_zero_and_negative():
    assert add(0, 0) == 0
    assert add(-4, 1) == -3


def test_large():
    assert add(10**18, 10**18) == 2 * 10**18
