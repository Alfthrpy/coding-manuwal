"""Helper bersama untuk test snippet Python."""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path
from types import ModuleType


def load_snippet(test_file: str, name: str) -> ModuleType:
    """Muat `<name>.py` yang berada satu folder dengan file test (`__file__`)."""
    path = Path(test_file).resolve().parent / f"{name}.py"
    spec = importlib.util.spec_from_file_location(f"snippet_{path.parent.name}_{name}", path)
    assert spec and spec.loader, f"tidak bisa memuat {path}"
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module
