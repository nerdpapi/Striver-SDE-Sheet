"""
Problem: 31. Next Permutation
Approach: Brute Force - Generate All Permutations
Time: O(n! * n * log(n!))
Space: O(n! * n)
"""

from itertools import permutations

class Solution:
    def nextPermutation(self, nums: list[int]) -> None:
        perms = sorted(set(permutations(nums)))

        index = perms.index(tuple(nums))

        if index == len(perms) - 1:
            nums[:] = perms[0]
        else:
            nums[:] = perms[index + 1]