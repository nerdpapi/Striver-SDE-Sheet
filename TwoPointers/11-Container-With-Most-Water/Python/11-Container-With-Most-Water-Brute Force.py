"""
Problem: 11. Container With Most Water
Approach: Optimal - Two Pointer Approach
Time: O(n)
Space: O(1)
"""

class Solution:
    def maxArea(self, height: list[int]) -> int:
        n = len(height)
        maxArea = 0

        for i in range(n):
            for j in range(i + 1, n):
                h = min(height[i], height[j])
                w = j - i

                area = h * w
                maxArea = max(maxArea, area)

        return maxArea