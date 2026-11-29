
"""
*
* Problem: Job Sequencing Problem
* Approach: Brute Force - Greedy + Slot Allocation
*
* Time Complexity: O(n log n + n * D)
* Space Complexity: O(n + D)
*
"""

class Solution:
    def jobSequencing(self, deadline, profit):
        n = len(deadline)

        jobs = list(zip(deadline, profit))
        jobs.sort(key=lambda x: x[1], reverse=True)

        totalProfit = 0
        count = 0

        maxDeadline = max(deadline)
        days = [-1] * (maxDeadline + 1)

        for i in range(n):

            for j in range(jobs[i][0], 0, -1):

                if days[j] == -1:
                    days[j] = i
                    count += 1
                    totalProfit += jobs[i][1]
                    break

        return [count, totalProfit]
