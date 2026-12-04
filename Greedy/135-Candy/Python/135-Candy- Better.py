
"""
*
* Problem: 135. Candy
* Approach: Better - Single Auxiliary Array
*
* Time Complexity: O(n)
* Space Complexity: O(n)
*
"""

class Solution:
    def candy(self, ratings: list[int]) -> int:
        n = len(ratings)

        left = [0] * n
        left[0] = 1

        for i in range(1, n):
            if ratings[i] > ratings[i - 1]:
                left[i] = left[i - 1] + 1
            else:
                left[i] = 1

        curr = 1
        right = 1

        total = max(1, left[n - 1])

        for i in range(n - 2, -1, -1):
            if ratings[i] > ratings[i + 1]:
                curr = right + 1
                right = curr
            else:
                curr = 1
                right = 1

            total += max(left[i], curr)

        return total
