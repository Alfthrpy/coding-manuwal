def remove_in_place(nums: list[int], val: int) -> int:
    """Buang semua `val` dari nums secara in-place; kembalikan panjang baru k.
    nums[:k] berisi elemen sisa dengan urutan asli."""
    write = 0  # posisi tulis berikutnya
    for read in range(len(nums)):
        if nums[read] != val:
            nums[write] = nums[read]
            write += 1
    return write
