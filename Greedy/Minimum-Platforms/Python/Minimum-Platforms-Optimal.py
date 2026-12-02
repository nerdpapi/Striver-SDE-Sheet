
"""
*
* Problem: Minimum Platforms
* Approach: Optimal - Greedy + Sorting + Two Pointers
*
* Time Complexity: O(n log n)
* Space Complexity: O(1) excluding sorting
*
"""

class Solution:
    def minPlatform(self, arr: list[int], dep: list[int]) -> int:
        n = len(arr)

        arr.sort()
        dep.sort()

        i = 0
        j = 0
        cnt = 0
        maxCnt = 0

        while i < n:
            if arr[i] <= dep[j]:
                cnt += 1
                i += 1
            else:
                cnt -= 1
                j += 1

            maxCnt = max(maxCnt, cnt)

        return maxCnt
