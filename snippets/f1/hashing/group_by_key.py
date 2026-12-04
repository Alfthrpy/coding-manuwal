def group_by_key(words: list[str]) -> list[list[str]]:
    """Kelompokkan anagram. Kunci = huruf yang diurutkan. O(n * L log L), L = panjang kata."""
    groups: dict[str, list[str]] = {}
    for w in words:
        key = "".join(sorted(w))  # anagram punya kunci yang sama
        groups.setdefault(key, []).append(w)
    return list(groups.values())  # urutan grup = urutan kemunculan pertama
