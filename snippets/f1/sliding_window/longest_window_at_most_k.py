def longest_window_at_most_k(s: str, k: int) -> int:
    """Panjang substring terpanjang yang berisi paling banyak k karakter berbeda. O(n)."""
    count: dict[str, int] = {}
    left = 0
    best = 0
    for right, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        while len(count) > k:  # window tidak valid: susutkan dari kiri
            out = s[left]
            count[out] -= 1
            if count[out] == 0:
                del count[out]
            left += 1
        best = max(best, right - left + 1)
    return best
