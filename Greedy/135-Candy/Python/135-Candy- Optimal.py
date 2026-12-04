
"""
*
* Problem: 135. Candy
* Approach: Optimal - Greedy + Slope Approach
*
* Time Complexity: O(n)
* Space Complexity: O(1)
*
"""

class Solution:
    def candy(self, ratings: list[int]) -> int:
        total = 1
        i = 1
        n = len(ratings)

        while i < n:

            # Flat slope
            if ratings[i] == ratings[i - 1]:
                total += 1
                i += 1
                continue

            # Increasing slope
            peak = 1

            while i < n and ratings[i] > ratings[i - 1]:
                peak += 1
                total += peak
                i += 1

            # Decreasing slope
            down = 1

            while i < n and ratings[i] < ratings[i - 1]:
                total += down
                down += 1
                i += 1

            # Adjust the peak if necessary
            if down > peak:
                total += down - peak

        return total
