
"""
*
* Problem: Fractional Knapsack
* Approach: Optimal - Greedy + Value-to-Weight Ratio
*
* Time Complexity: O(n log n)
* Space Complexity: O(n)
*
"""

class Solution:
    def fractionalKnapsack(self, val, wt, capacity):
        items = list(zip(val, wt))

        items.sort(key=lambda x: x[0] / x[1], reverse=True)

        n = len(items)
        total = 0

        for i in range(n):

            # Take the complete item
            if items[i][1] <= capacity:
                total += items[i][0]
                capacity -= items[i][1]

            # Take a fraction of the item
            else:
                total += (items[i][0] * capacity) / items[i][1]
                break

        return total
