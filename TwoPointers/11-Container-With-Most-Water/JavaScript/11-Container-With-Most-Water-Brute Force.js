/*
Problem: 11. Container With Most Water
Approach: Brute Force - Check All Possible Pairs
Time: O(n²)
Space: O(1)
*/

var maxArea = function(height) {
    let n = height.length;
    let maxArea = 0;

    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            let h = Math.min(height[i], height[j]);
            let w = j - i;

            let area = h * w;
            maxArea = Math.max(maxArea, area);
        }
    }

    return maxArea;
};