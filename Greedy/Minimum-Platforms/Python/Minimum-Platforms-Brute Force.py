
"""
*
* Problem: Minimum Platforms
* Approach: Brute Force - Count Overlapping Trains
*
* Time Complexity: O(n²)
* Space Complexity: O(1)
*
"""

class Solution:
    def minPlatform(self, arr: list[int], dep: list[int]) -> int:
        maxCnt = 0
        n = len(arr)

        for i in range(n):
            cnt = 0

            for j in range(n):
                if arr[j] <= arr[i] <= dep[j]:
                    cnt += 1

            maxCnt = max(maxCnt, cnt)

        return maxCnt
