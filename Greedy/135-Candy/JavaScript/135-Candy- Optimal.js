
/*
 * Problem: 135. Candy
 * Approach: Optimal - Greedy + Slope Approach
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

var candy = function(ratings) {
    let total = 1;
    let i = 1;
    let n = ratings.length;

    while (i < n) {

        // Flat slope
        if (ratings[i] === ratings[i - 1]) {
            total++;
            i++;
            continue;
        }

        // Increasing slope
        let peak = 1;

        while (i < n && ratings[i] > ratings[i - 1]) {
            peak++;
            total += peak;
            i++;
        }

        // Decreasing slope
        let down = 1;

        while (i < n && ratings[i] < ratings[i - 1]) {
            total += down;
            down++;
            i++;
        }

        // Adjust the peak if necessary
        if (down > peak) {
            total += down - peak;
        }
    }

    return total;
};
