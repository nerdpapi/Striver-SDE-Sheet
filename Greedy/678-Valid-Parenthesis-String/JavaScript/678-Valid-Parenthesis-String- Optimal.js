
/*
 * Problem: 678. Valid Parenthesis String
 * Approach: Optimal - Greedy + Range of Open Parentheses
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

var checkValidString = function(s) {
    let min_range = 0;
    let max_range = 0;

    for (let st of s) {
        if (st === '(') {
            min_range++;
            max_range++;

        } else if (st === ')') {
            min_range--;
            max_range--;

        } else {
            min_range--;
            max_range++;
        }

        if (min_range < 0) {
            min_range = 0;
        }

        if (max_range < 0) {
            return false;
        }
    }

    return min_range === 0;
};
