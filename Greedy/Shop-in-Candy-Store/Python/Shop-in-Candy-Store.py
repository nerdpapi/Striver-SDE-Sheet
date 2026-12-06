
"""
*
* Problem: Shop in Candy Store
* Approach: Optimal - Greedy + Sorting + Two Pointers
*
* Time Complexity: O(n log n)
* Space Complexity: O(1) excluding sorting
*
"""

class Solution:
    def minMaxCandy(self, prices, k):
        prices.sort()
        n = len(prices)

        # Calculate maximum cost
        maxCost = 0
        free = 0
        buy = n - 1

        while free <= buy:
            maxCost += prices[buy]
            buy -= 1
            free += k

        # Calculate minimum cost
        minCost = 0
        buy = 0
        free = n - 1

        while buy <= free:
            minCost += prices[buy]
            buy += 1
            free -= k

        return [minCost, maxCost]
