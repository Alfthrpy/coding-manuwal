def min_window_cover(s: str, t: str) -> str:
    """Substring terpendek dari s yang memuat semua karakter t. "" bila tidak ada."""
    if not t or len(t) > len(s):
        return ""
    need: dict[str, int] = {}
    for ch in t:
        need[ch] = need.get(ch, 0) + 1
    missing = len(t)  # berapa karakter t yang masih kurang di window
    have: dict[str, int] = {}
    left = 0
    best_len = len(s) + 1
    best_left = 0
    for right, ch in enumerate(s):
        if ch in need:
            have[ch] = have.get(ch, 0) + 1
            if have[ch] <= need[ch]:
                missing -= 1
        while missing == 0:  # window valid: susutkan selagi masih valid
            if right - left + 1 < best_len:
                best_len = right - left + 1
                best_left = left
            out = s[left]
            if out in need:
                have[out] -= 1
                if have[out] < need[out]:
                    missing += 1
            left += 1
    return "" if best_len > len(s) else s[best_left : best_left + best_len]
