import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

eval_rpn = load_snippet(__file__, "eval_rpn").eval_rpn


def gen(rng, depth):
    """Pohon ekspresi acak -> (token postfix, nilai). Pembagian dipotong ke arah nol."""
    if depth == 0 or rng.random() < 0.3:
        n = rng.randint(-9, 9)
        return [str(n)], n
    lt, lv = gen(rng, depth - 1)
    rt, rv = gen(rng, depth - 1)
    op = rng.choice("+-*/")
    if op == "/":
        if rv == 0:
            op = "+"
        else:
            q = abs(lv) // abs(rv)
            return lt + rt + ["/"], -q if (lv < 0) != (rv < 0) else q
    val = {"+": lv + rv, "-": lv - rv, "*": lv * rv}[op]
    return lt + rt + [op], val


def test_examples():
    assert eval_rpn(["2", "1", "+", "3", "*"]) == 9
    assert eval_rpn(["4", "13", "5", "/", "+"]) == 6
    assert eval_rpn(["10", "6", "9", "3", "+", "-11", "*", "/", "*", "17", "+", "5", "+"]) == 22


def test_edge_cases():
    assert eval_rpn(["7"]) == 7
    assert eval_rpn(["-7", "2", "/"]) == -3  # dipotong ke arah nol, bukan ke bawah
    assert eval_rpn(["7", "-2", "/"]) == -3
    assert eval_rpn(["-7", "-2", "/"]) == 3
    assert eval_rpn(["1", "2", "-"]) == -1  # urutan operan: a - b
    assert eval_rpn(["0", "5", "/"]) == 0
    assert eval_rpn(["1000000000000000", "3", "/"]) == 333333333333333


def test_random_vs_tree():
    rng = random.Random(63)
    for _ in range(500):
        tokens, value = gen(rng, 4)
        assert eval_rpn(tokens) == value
