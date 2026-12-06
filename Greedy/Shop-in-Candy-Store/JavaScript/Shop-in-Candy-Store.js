
/*
 * Problem: Shop in Candy Store
 * Approach: Optimal - Greedy + Sorting + Two Pointers
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) excluding sorting
 */

class Solution {
    minMaxCandy(prices, k) {
        prices.sort((a, b) => a - b);
        let n = prices.length;

        // Calculate maximum cost
        let maxCost = 0;
        let free = 0;
        let buy = n - 1;

        while (free <= buy) {
            maxCost += prices[buy];
            buy--;
            free += k;
        }

        // Calculate minimum cost
        let minCost = 0;
        buy = 0;
        free = n - 1;

        while (buy <= free) {
            minCost += prices[buy];
            buy++;
            free -= k;
        }

        return [minCost, maxCost];
    }
}
