
"""
*
* Problem: 435. Non-overlapping Intervals
* Approach: Optimal - Greedy + Sorting by End Time
*
* Time Complexity: O(n log n)
* Space Complexity: O(1) auxiliary space, excluding sorting
*
"""

class Solution:
    def eraseOverlapIntervals(self, intervals: list[list[int]]) -> int:
        intervals.sort(key=lambda x: x[1])

        n = len(intervals)
        cnt = 1
        lastEnd = intervals[0][1]

        for i in range(1, n):
            if intervals[i][0] >= lastEnd:
                cnt += 1
                lastEnd = intervals[i][1]

        return n - cnt
