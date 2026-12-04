from functools import cache


@cache  # simpan hasil per n: tiap n dihitung sekali, O(n) bukan O(2^n)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)
