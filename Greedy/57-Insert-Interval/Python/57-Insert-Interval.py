
"""
*
* Problem: 57. Insert Interval
* Approach: Optimal - Greedy + Three-Phase Linear Traversal
*
* Time Complexity: O(n)
* Space Complexity: O(n) including output
* Auxiliary Space: O(1) excluding output
*
"""

class Solution:
    def insert(self, intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:
        n = len(intervals)
        i = 0
        res = []

        # Phase 1: Non-overlapping intervals before newInterval
        while i < n and intervals[i][1] < newInterval[0]:
            res.append(intervals[i])
            i += 1

        # Phase 2: Merge overlapping intervals
        while i < n and intervals[i][0] <= newInterval[1]:
            newInterval[0] = min(newInterval[0], intervals[i][0])
            newInterval[1] = max(newInterval[1], intervals[i][1])
            i += 1

        res.append(newInterval)

        # Phase 3: Non-overlapping intervals after newInterval
        while i < n:
            res.append(intervals[i])
            i += 1

        return res