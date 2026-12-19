"""
Problem: 11. Container With Most Water
Approach: Optimal - Two Pointer Approach
Time: O(n)
Space: O(1)
"""

class Solution:
    def removeDuplicates(self, nums: list[int]) -> int:
        n = len(nums)

        if n == 0:
            return 0

        j = 0

        for i in range(1, n):
            if nums[j] != nums[i]:
                j += 1
                nums[j] = nums[i]

        return j + 1