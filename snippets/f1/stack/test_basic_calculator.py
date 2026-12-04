import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

basic_calculator = load_snippet(__file__, "basic_calculator").basic_calculator


def gen(rng, depth):
    """Ekspresi acak -> (teks, nilai). Memakai + - kurung dan minus unary."""
    if depth == 0 or rng.random() < 0.3:
        n = rng.randint(0, 20)
        return str(n), n
    lt, lv = gen(rng, depth - 1)
    rt, rv = gen(rng, depth - 1)
    op = rng.choice("+-")
    right = f"({rt})" if rng.random() < 0.5 else rt
    if right == rt and op == "-" and any(c in rt for c in "+-"):
        right = f"({rt})"  # tanpa kurung, a - b + c dibaca beda
    val = lv + rv if op == "+" else lv - rv
    text = f"{lt} {op} {right}"
    if rng.random() < 0.3:
        return f"-({text})", -val
    return text, val


def test_examples():
    assert basic_calculator("1 + 1") == 2
    assert basic_calculator(" 2-1 + 2 ") == 3
    assert basic_calculator("(1+(4+5+2)-3)+(6+8)") == 23


def test_edge_cases():
    assert basic_calculator("0") == 0
    assert basic_calculator("-(2 + 3)") == -5
    assert basic_calculator("(-2)") == -2
    assert basic_calculator("1 - (-2)") == 3
    assert basic_calculator("2147483647") == 2147483647
    assert basic_calculator("10 - (2 - (3 - 4))") == 7
    assert basic_calculator("((((5))))") == 5


def test_random_vs_tree_and_eval():
    rng = random.Random(64)
    for _ in range(500):
        text, value = gen(rng, 4)
        assert basic_calculator(text) == value, text
        assert basic_calculator(text) == eval(text), text  # noqa: S307 - input dari generator sendiri
