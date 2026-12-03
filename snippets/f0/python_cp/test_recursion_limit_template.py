import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "recursion_limit_template")


def test_main_runs_deep_recursion(capsys):
    old = sys.getrecursionlimit()
    try:
        m.main()
    finally:
        sys.setrecursionlimit(old)
    assert capsys.readouterr().out.strip() == str(200_000 * 200_001 // 2)
