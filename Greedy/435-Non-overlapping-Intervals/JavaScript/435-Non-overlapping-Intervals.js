
/*
 * Problem: 435. Non-overlapping Intervals
 * Approach: Optimal - Greedy + Sorting by End Time
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(1) auxiliary space, excluding sorting
 */

var eraseOverlapIntervals = function(intervals) {
    intervals.sort((a, b) => a[1] - b[1]);

    let n = intervals.length;
    let cnt = 1;
    let lastEnd = intervals[0][1];

    for (let i = 1; i < n; i++) {
        if (intervals[i][0] >= lastEnd) {
            cnt++;
            lastEnd = intervals[i][1];
        }
    }

    return n - cnt;
};
