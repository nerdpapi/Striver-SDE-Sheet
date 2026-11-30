
/*
 * Problem: Maximum Meetings in One Room
 * Approach: Optimal - Greedy + Sorting by Finish Time
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */

class Solution {
    maxMeetings(s, f) {
        let meetings = [];

        for (let i = 0; i < s.length; i++) {
            meetings.push([s[i], f[i], i + 1]);
        }

        meetings.sort((a, b) => a[1] - b[1]);

        let cnt = 1;
        let lastEndTime = meetings[0][1];
        let n = meetings.length;

        let ds = [meetings[0][2]];

        for (let i = 1; i < n; i++) {
            if (meetings[i][0] > lastEndTime) {
                cnt++;
                lastEndTime = meetings[i][1];
                ds.push(meetings[i][2]);
            }
        }

        return ds.sort((a, b) => a - b);
    }
}
