"""
Problem: Remove Duplicates from Sorted Array
Approach: Two Pointers - In-Place
Time Complexity: O(n)
Space Complexity: O(1)
"""

class Solution:
    def maxArea(self, height: list[int]) -> int:
        n = len(height)
        maxWater = 0

        i = 0
        j = n - 1

        while i < j:
            h = min(height[i], height[j])
            w = j - i

            area = h * w
            maxWater = max(maxWater, area)

            if height[i] < height[j]:
                i += 1
            else:
                j -= 1

        return maxWater