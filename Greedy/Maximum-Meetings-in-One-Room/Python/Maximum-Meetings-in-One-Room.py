
"""
*
* Problem: Maximum Meetings in One Room
* Approach: Optimal - Greedy + Sorting by Finish Time
*
* Time Complexity: O(n log n)
* Space Complexity: O(n)
*
"""

class Solution:
    def maxMeetings(self, s, f):
        meetings = []

        for i in range(len(s)):
            meetings.append((s[i], f[i], i + 1))

        meetings.sort(key=lambda x: x[1])

        cnt = 1
        lastEndTime = meetings[0][1]
        n = len(meetings)

        ds = [meetings[0][2]]

        for i in range(1, n):
            if meetings[i][0] > lastEndTime:
                cnt += 1
                lastEndTime = meetings[i][1]
                ds.append(meetings[i][2])

        return sorted(ds)
