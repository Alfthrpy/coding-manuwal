import copy
import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

word_search = load_snippet(__file__, "word_search").word_search

BOARD = [list("ABCE"), list("SFCS"), list("ADEE")]


def brute(board: list[list[str]], word: str) -> bool:
    """Pembanding: DFS dengan himpunan visited (implementasi berbeda dari snippet)."""
    rows, cols = len(board), len(board[0])

    def go(r: int, c: int, k: int, seen: frozenset[tuple[int, int]]) -> bool:
        if not (0 <= r < rows and 0 <= c < cols) or (r, c) in seen or board[r][c] != word[k]:
            return False
        if k == len(word) - 1:
            return True
        seen = seen | {(r, c)}
        return any(go(r + dr, c + dc, k + 1, seen) for dr, dc in ((1, 0), (-1, 0), (0, 1), (0, -1)))

    return any(go(r, c, 0, frozenset()) for r in range(rows) for c in range(cols))


def test_examples():
    assert word_search(copy.deepcopy(BOARD), "ABCCED") is True
    assert word_search(copy.deepcopy(BOARD), "SEE") is True
    assert word_search(copy.deepcopy(BOARD), "ABCB") is False  # tidak boleh pakai sel B dua kali


def test_edge_cases():
    assert word_search([["a"]], "a") is True
    assert word_search([["a"]], "b") is False
    assert word_search([["a"]], "aa") is False
    assert word_search([["a"]], "") is True
    assert word_search([], "a") is False
    assert word_search([["a", "a"]], "aaa") is False


def test_board_restored_after_search():
    board = copy.deepcopy(BOARD)
    word_search(board, "ABCCED")
    word_search(board, "ABCB")
    assert board == BOARD


def test_random_vs_brute_force():
    rng = random.Random(81)
    for _ in range(500):
        r, c = rng.randint(1, 3), rng.randint(1, 3)
        board = [[rng.choice("ab") for _ in range(c)] for _ in range(r)]
        word = "".join(rng.choice("ab") for _ in range(rng.randint(1, 6)))
        original = copy.deepcopy(board)
        assert word_search(board, word) == brute(original, word)
        assert board == original
