
"""
*
* Problem: Job Sequencing Problem
* Approach: Optimal - Greedy + Min Heap
*
* Time Complexity: O(n log n)
* Space Complexity: O(n)
*
"""

import heapq

class Solution:
    def jobSequencing(self, deadline, profit):
        n = len(deadline)

        jobs = list(zip(deadline, profit))
        jobs.sort(key=lambda x: x[0])

        minHeap = []

        for i in range(n):

            heapq.heappush(minHeap, jobs[i][1])

            if len(minHeap) > jobs[i][0]:
                heapq.heappop(minHeap)

        return [len(minHeap), sum(minHeap)]
