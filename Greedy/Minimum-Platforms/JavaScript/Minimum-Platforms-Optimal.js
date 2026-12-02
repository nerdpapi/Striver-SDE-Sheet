
/*
 * Problem: Minimum Platforms
 * Approach: Optimal - Greedy + Sorting + Two Pointers
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) excluding sorting
 */

class Solution {
    minPlatform(arr, dep) {
        let n = arr.length;

        arr.sort((a, b) => a - b);
        dep.sort((a, b) => a - b);

        let i = 0;
        let j = 0;
        let cnt = 0;
        let maxCnt = 0;

        while (i < n) {
            if (arr[i] <= dep[j]) {
                cnt++;
                i++;
            } else {
                cnt--;
                j++;
            }

            maxCnt = Math.max(maxCnt, cnt);
        }

        return maxCnt;
    }
}
