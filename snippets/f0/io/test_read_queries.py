import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

read_queries = load_snippet(__file__, "read_queries").read_queries


def test_examples_and_edges():
    assert read_queries("2\n1 5 6\n2 -1 0\n") == [(1, 5, 6), (2, -1, 0)]
    assert read_queries("0\n") == []
    assert read_queries("1\r\n3 1000000000000 7") == [(3, 10**12, 7)]
