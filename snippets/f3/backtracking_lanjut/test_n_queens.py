import sys
from itertools import permutations
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

n_queens = load_snippet(__file__, "n_queens").n_queens

KNOWN_COUNTS = {1: 1, 2: 0, 3: 0, 4: 2, 5: 10, 6: 4, 7: 40, 8: 92}


def cols_of(board: list[str]) -> list[int]:
    return [row.index("Q") for row in board]


def brute_count(n: int) -> int:
    # permutasi kolom = satu ratu per baris dan kolom; tinggal cek diagonal
    return sum(
        1
        for p in permutations(range(n))
        if len({r + c for r, c in enumerate(p)}) == n and len({r - c for r, c in enumerate(p)}) == n
    )


def test_examples():
    assert sorted(n_queens(4)) == sorted(
        [[".Q..", "...Q", "Q...", "..Q."], ["..Q.", "Q...", "...Q", ".Q.."]]
    )
    assert n_queens(1) == [["Q"]]


def test_edge_cases():
    assert n_queens(2) == []
    assert n_queens(3) == []
    assert n_queens(0) == [[]]


def test_counts_match_known_values():
    for n, count in KNOWN_COUNTS.items():
        assert len(n_queens(n)) == count


def test_boards_are_valid_and_unique():
    for n in range(1, 8):
        boards = n_queens(n)
        assert len({tuple(b) for b in boards}) == len(boards)
        for b in boards:
            assert len(b) == n and all(len(row) == n and row.count("Q") == 1 for row in b)
            cs = cols_of(b)
            assert len(set(cs)) == n
            assert len({r + c for r, c in enumerate(cs)}) == n
            assert len({r - c for r, c in enumerate(cs)}) == n


def test_vs_brute_force_count():
    for n in range(1, 8):
        assert len(n_queens(n)) == brute_count(n)
