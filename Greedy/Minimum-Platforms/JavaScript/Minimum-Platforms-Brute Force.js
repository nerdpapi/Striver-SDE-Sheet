
/*
 * Problem: Minimum Platforms
 * Approach: Brute Force - Count Overlapping Trains
 *
 * Time Complexity: O(n²)
 * Space Complexity: O(1)
 */

class Solution {
    minPlatform(arr, dep) {
        let maxCnt = 0;
        let n = arr.length;

        for (let i = 0; i < n; i++) {
            let cnt = 0;

            for (let j = 0; j < n; j++) {
                if (arr[j] <= arr[i] && arr[i] <= dep[j]) {
                    cnt++;
                }
            }

            maxCnt = Math.max(maxCnt, cnt);
        }

        return maxCnt;
    }
}
