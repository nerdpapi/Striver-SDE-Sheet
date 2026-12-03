
"""
*
* Problem: 678. Valid Parenthesis String
* Approach: Better - Recursion + DP Memoization
*
* Time Complexity: O(n^2)
* Space Complexity: O(n^2)
*
"""

class Solution:
    def checkValidString(self, s: str) -> bool:
        n = len(s)

        dp = [[-1] * (n + 1) for _ in range(n)]

        def solve(idx, cnt):
            if cnt < 0:
                return False

            if idx == n:
                return cnt == 0

            if dp[idx][cnt] != -1:
                return dp[idx][cnt]

            if s[idx] == '(':
                dp[idx][cnt] = solve(idx + 1, cnt + 1)

            elif s[idx] == ')':
                dp[idx][cnt] = solve(idx + 1, cnt - 1)

            else:
                dp[idx][cnt] = (
                    solve(idx + 1, cnt + 1) or
                    solve(idx + 1, cnt - 1) or
                    solve(idx + 1, cnt)
                )

            return dp[idx][cnt]

        return solve(0, 0)
