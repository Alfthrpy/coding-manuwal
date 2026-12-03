import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "read_grid")


def test_read_grid():
    assert m.read_grid("2 3\n1 2 3\n4 5 6\n") == [[1, 2, 3], [4, 5, 6]]
    assert m.read_grid("1 1\n-7") == [[-7]]
    assert m.read_grid("0 0\n") == []
    assert m.read_grid("3 1\r\n1\r\n2\r\n3\r\n") == [[1], [2], [3]]


def test_read_char_grid():
    assert m.read_char_grid(["#.#", "..."]) == [list("#.#"), list("...")]
    assert m.read_char_grid(["ab\r", "", "cd "]) == [["a", "b"], ["c", "d"]]
    assert m.read_char_grid([]) == []
