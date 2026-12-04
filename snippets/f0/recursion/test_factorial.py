import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

factorial = load_snippet(__file__, "factorial").factorial


def test_examples_and_edges():
    assert factorial(0) == 1
    assert factorial(1) == 1
    assert factorial(5) == 120
    assert factorial(20) == 2432902008176640000
    assert factorial(25) == math.factorial(25)
    assert factorial(-3) == 1  # input negatif ditangani base case, bukan loop tak hingga
