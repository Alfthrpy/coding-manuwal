import io
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from conftest import load_snippet  # noqa: E402

m = load_snippet(__file__, "fast_io")


def run(monkeypatch, capsys, text: str) -> str:
    monkeypatch.setattr(sys, "stdin", io.TextIOWrapper(io.BytesIO(text.encode())))
    m.main()
    return capsys.readouterr().out


def test_example(monkeypatch, capsys):
    assert run(monkeypatch, capsys, "3\n1 2 3\n") == "6\n"


def test_edge_cases(monkeypatch, capsys):
    assert run(monkeypatch, capsys, "0\n") == "0\n"
    assert run(monkeypatch, capsys, "1\n-5") == "-5\n"
    assert run(monkeypatch, capsys, "2\r\n1000000000000 1000000000000\r\n") == "2000000000000\n"
    assert run(monkeypatch, capsys, "3\n\n 4\n\n5   6\n") == "15\n"
