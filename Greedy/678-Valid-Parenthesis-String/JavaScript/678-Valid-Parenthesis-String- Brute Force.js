
/*
 * Problem: 678. Valid Parenthesis String
 * Approach: Brute Force - Recursion + Backtracking
 *
 * Time Complexity: O(3^n)
 * Space Complexity: O(n)
 */

var checkValidString = function(s) {
    let n = s.length;

    function solve(idx, cnt) {
        if (cnt < 0) {
            return false;
        }

        if (idx === n) {
            return cnt === 0;
        }

        if (s[idx] === '(') {
            return solve(idx + 1, cnt + 1);
        }

        if (s[idx] === ')') {
            return solve(idx + 1, cnt - 1);
        }

        return (
            solve(idx + 1, cnt + 1) ||
            solve(idx + 1, cnt - 1) ||
            solve(idx + 1, cnt)
        );
    }

    return solve(0, 0);
};
