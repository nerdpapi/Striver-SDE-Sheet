
/*
 * Problem: 57. Insert Interval
 * Approach: Optimal - Greedy + Three-Phase Linear Traversal
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n) including output
 * Auxiliary Space: O(1) excluding output
 */

var insert = function(intervals, newInterval) {
    let n = intervals.length;
    let i = 0;
    let res = [];

    // Phase 1: Non-overlapping intervals before newInterval
    while (i < n && intervals[i][1] < newInterval[0]) {
        res.push(intervals[i]);
        i++;
    }

    // Phase 2: Merge overlapping intervals
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }

    res.push(newInterval);

    // Phase 3: Non-overlapping intervals after newInterval
    while (i < n) {
        res.push(intervals[i]);
        i++;
    }

    return res;
};
