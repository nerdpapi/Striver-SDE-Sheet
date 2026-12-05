
/*
 * Problem: Fractional Knapsack
 * Approach: Optimal - Greedy + Value-to-Weight Ratio
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */

class Solution {
    fractionalKnapsack(val, wt, capacity) {
        let items = val.map((value, i) => [value, wt[i]]);

        items.sort((a, b) => (b[0] / b[1]) - (a[0] / a[1]));

        let n = items.length;
        let total = 0;

        for (let i = 0; i < n; i++) {

            // Take the complete item
            if (items[i][1] <= capacity) {
                total += items[i][0];
                capacity -= items[i][1];
            }

            // Take a fraction of the item
            else {
                total += (items[i][0] * capacity) / items[i][1];
                break;
            }
        }

        return total;
    }
}
