
/*
 * Problem: Job Sequencing Problem
 * Approach: Brute Force - Greedy + Slot Allocation
 *
 * Time Complexity: O(n log n + n * D)
 * Space Complexity: O(n + D)
 */

class Solution {
    jobSequencing(deadline, profit) {
        let n = deadline.length;

        let jobs = deadline.map((d, i) => [d, profit[i]]);

        jobs.sort((a, b) => b[1] - a[1]);

        let totalProfit = 0;
        let count = 0;

        let maxDeadline = 0;

        for (let d of deadline) {
            maxDeadline = Math.max(maxDeadline, d);
        }

        let days = new Array(maxDeadline + 1).fill(-1);

        for (let i = 0; i < n; i++) {

            for (let j = jobs[i][0]; j > 0; j--) {

                if (days[j] === -1) {
                    days[j] = i;
                    count++;
                    totalProfit += jobs[i][1];
                    break;
                }
            }
        }

        return [count, totalProfit];
    }
}
