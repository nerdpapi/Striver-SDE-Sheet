
/*
 * Problem: 678. Valid Parenthesis String
 * Approach: Better - Recursion + DP Memoization
 *
 * Time Complexity: O(n^2)
 * Space Complexity: O(n^2)
 */

var checkValidString = function(s) {
    let n = s.length;

    let dp = Array.from(
        { length: n },
        () => new Array(n + 1).fill(-1)
    );

    function solve(idx, cnt) {
        if (cnt < 0) {
            return false;
        }

        if (idx === n) {
            return cnt === 0;
        }

        if (dp[idx][cnt] !== -1) {
            return dp[idx][cnt];
        }

        if (s[idx] === '(') {
            dp[idx][cnt] = solve(idx + 1, cnt + 1);

        } else if (s[idx] === ')') {
            dp[idx][cnt] = solve(idx + 1, cnt - 1);

        } else {
            dp[idx][cnt] = (
                solve(idx + 1, cnt + 1) ||
                solve(idx + 1, cnt - 1) ||
                solve(idx + 1, cnt)
            );
        }

        return dp[idx][cnt];
    }

    return solve(0, 0);
};
