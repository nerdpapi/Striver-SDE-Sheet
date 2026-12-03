
"""
*
* Problem: 678. Valid Parenthesis String
* Approach: Optimal - Greedy + Range of Open Parentheses
*
* Time Complexity: O(n)
* Space Complexity: O(1)
*
"""

class Solution:
    def checkValidString(self, s: str) -> bool:
        min_range = 0
        max_range = 0

        for st in s:
            if st == '(':
                min_range += 1
                max_range += 1

            elif st == ')':
                min_range -= 1
                max_range -= 1

            else:
                min_range -= 1
                max_range += 1

            if min_range < 0:
                min_range = 0

            if max_range < 0:
                return False

        return min_range == 0
