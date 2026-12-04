import random
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

sum_subarray_mins = load_snippet(__file__, "sum_subarray_mins").sum_subarray_mins
MOD = 1_000_000_007


def brute(arr):
    return sum(min(arr[i : j + 1]) for i in range(len(arr)) for j in range(i, len(arr))) % MOD


def test_examples():
    assert sum_subarray_mins([3, 1, 2, 4]) == 17
    assert sum_subarray_mins([11, 81, 94, 43, 3]) == 444


def test_edge_cases():
    assert sum_subarray_mins([]) == 0
    assert sum_subarray_mins([5]) == 5
    assert sum_subarray_mins([2, 2, 2]) == 2 * 6  # duplikat: tiap subarray dihitung sekali
    assert sum_subarray_mins([1, 2, 3]) == 1 + 2 + 3 + 1 + 2 + 1
    assert sum_subarray_mins([3, 2, 1]) == 3 + 2 + 1 + 2 + 1 + 1


def test_modulo():
    arr = [30000] * 3000
    assert sum_subarray_mins(arr) == (30000 * 3000 * 3001 // 2) % MOD


def test_random_vs_brute_force():
    rng = random.Random(54)
    for _ in range(500):
        arr = [rng.randint(1, 6) for _ in range(rng.randint(0, 10))]
        assert sum_subarray_mins(arr) == brute(arr)
