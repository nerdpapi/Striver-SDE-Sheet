
/*
 * Problem: 135. Candy
 * Approach: Better - Single Auxiliary Array
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

var candy = function(ratings) {
    let n = ratings.length;

    let left = new Array(n).fill(0);
    left[0] = 1;

    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            left[i] = left[i - 1] + 1;
        } else {
            left[i] = 1;
        }
    }

    let curr = 1;
    let right = 1;

    let total = Math.max(1, left[n - 1]);

    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            curr = right + 1;
            right = curr;
        } else {
            curr = 1;
            right = 1;
        }

        total += Math.max(left[i], curr);
    }

    return total;
};
