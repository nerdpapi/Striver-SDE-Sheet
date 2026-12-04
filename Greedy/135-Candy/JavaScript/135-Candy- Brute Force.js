
/*
 * Problem: 135. Candy
 * Approach: Brute Force - Two Auxiliary Arrays
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 */

var candy = function(ratings) {
    let n = ratings.length;

    let left = new Array(n).fill(0);
    let right = new Array(n).fill(0);

    left[0] = 1;
    right[n - 1] = 1;

    for (let i = 1; i < n; i++) {
        if (ratings[i] > ratings[i - 1]) {
            left[i] = left[i - 1] + 1;
        } else {
            left[i] = 1;
        }
    }

    for (let i = n - 2; i >= 0; i--) {
        if (ratings[i] > ratings[i + 1]) {
            right[i] = right[i + 1] + 1;
        } else {
            right[i] = 1;
        }
    }

    let total = 0;

    for (let i = 0; i < n; i++) {
        total += Math.max(left[i], right[i]);
    }

    return total;
};
