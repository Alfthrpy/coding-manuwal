import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

fib = load_snippet(__file__, "fib_memo").fib


def test_examples_and_edges():
    assert [fib(i) for i in range(10)] == [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
    assert fib(0) == 0
    assert fib(1) == 1
    assert fib(90) == 2880067194370816120


def test_matches_iterative():
    a, b = 0, 1
    for n in range(300):
        assert fib(n) == a
        a, b = b, a + b
