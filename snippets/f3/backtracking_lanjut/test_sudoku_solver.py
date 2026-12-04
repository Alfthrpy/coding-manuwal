import copy
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

sudoku_solver = load_snippet(__file__, "sudoku_solver").sudoku_solver

PUZZLE = [
    "53..7....",
    "6..195...",
    ".98....6.",
    "8...6...3",
    "4..8.3..1",
    "7...2...6",
    ".6....28.",
    "...419..5",
    "....8..79",
]


def parse(rows: list[str]) -> list[list[str]]:
    return [list(r) for r in rows]


def is_valid_solution(board: list[list[str]]) -> bool:
    digits = set("123456789")
    units = [board[r] for r in range(9)]
    units += [[board[r][c] for r in range(9)] for c in range(9)]
    units += [
        [board[br * 3 + i][bc * 3 + j] for i in range(3) for j in range(3)]
        for br in range(3)
        for bc in range(3)
    ]
    return all(set(u) == digits and len(u) == 9 for u in units)


def test_leetcode_example():
    board = parse(PUZZLE)
    assert sudoku_solver(board) is True
    assert is_valid_solution(board)
    for r in range(9):  # angka awal tidak berubah
        for c in range(9):
            if PUZZLE[r][c] != ".":
                assert board[r][c] == PUZZLE[r][c]
    assert "".join(board[0]) == "534678912"  # solusi unik yang dikenal


def test_already_solved_board():
    board = parse(PUZZLE)
    sudoku_solver(board)
    again = copy.deepcopy(board)
    assert sudoku_solver(again) is True
    assert again == board


def test_empty_board_gets_a_valid_solution():
    board = parse(["........."] * 9)
    assert sudoku_solver(board) is True
    assert is_valid_solution(board)


def test_invalid_initial_board():
    rows = [r for r in PUZZLE]
    rows[0] = "53..7...5"  # dua angka 5 di baris yang sama
    board = parse(rows)
    assert sudoku_solver(board) is False


def test_unsolvable_board_is_restored():
    rows = ["........."] * 9
    rows[0] = "12345678."
    rows[1] = "........9"  # sel (0, 8) harus 9 tapi kolom 8 sudah punya 9
    board = parse(rows)
    before = copy.deepcopy(board)
    assert sudoku_solver(board) is False
    assert board == before
