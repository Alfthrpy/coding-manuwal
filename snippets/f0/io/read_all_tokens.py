import sys
from collections.abc import Callable


def make_reader(text: str) -> Callable[[], str]:
    # kembalikan fungsi next_token(); tiap panggilan mengambil satu token berikutnya
    tokens = iter(text.split())
    return lambda: next(tokens)


def main() -> None:
    next_token = make_reader(sys.stdin.read())
    n = int(next_token())
    nums = [int(next_token()) for _ in range(n)]
    print(*nums)
