import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

valid_parentheses = load_snippet(__file__, "valid_parentheses").valid_parentheses


def brute(s):
    prev = None
    while prev != s:
        prev = s
        s = s.replace("()", "").replace("[]", "").replace("{}", "")
    return s == ""


def test_examples():
    assert valid_parentheses("()")
    assert valid_parentheses("()[]{}")
    assert not valid_parentheses("(]")
    assert valid_parentheses("{[]}")
    assert not valid_parentheses("([)]")


def test_edge_cases():
    assert valid_parentheses("")
    assert not valid_parentheses("(")
    assert not valid_parentheses(")")
    assert not valid_parentheses("((")
    assert not valid_parentheses("))")
    assert not valid_parentheses(")(")
    assert valid_parentheses("(" * 1000 + ")" * 1000)


def test_random_vs_brute_force():
    rng = random.Random(61)
    for _ in range(1000):
        s = "".join(rng.choice("()[]{}") for _ in range(rng.randint(0, 10)))
        assert valid_parentheses(s) == brute(s), s
