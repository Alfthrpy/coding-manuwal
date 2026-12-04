import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

make_reader = load_snippet(__file__, "read_all_tokens").make_reader


def test_example():
    nxt = make_reader("3\n10 20\n30\n")
    assert [nxt() for _ in range(4)] == ["3", "10", "20", "30"]


def test_whitespace_and_empty():
    nxt = make_reader("  a \r\n\n b\t c ")
    assert [nxt(), nxt(), nxt()] == ["a", "b", "c"]
    with pytest.raises(StopIteration):
        nxt()
    with pytest.raises(StopIteration):
        make_reader("")()
