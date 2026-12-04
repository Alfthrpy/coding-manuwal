from functools import cmp_to_key


def largest_number(nums: list[int]) -> str:
    """Susun bilangan non-negatif agar gabungannya jadi angka terbesar (LeetCode 179)."""
    strs = [str(x) for x in nums]

    def compare(a: str, b: str) -> int:
        # a harus di depan b bila "ab" > "ba" (bandingkan sebagai string sepanjang sama)
        if a + b > b + a:
            return -1
        if a + b < b + a:
            return 1
        return 0

    strs.sort(key=cmp_to_key(compare))
    result = "".join(strs)
    if not result:
        return ""
    return "0" if result[0] == "0" else result  # semua nol -> "0", bukan "000"
