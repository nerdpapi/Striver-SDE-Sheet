/*
Problem: 11. Container With Most Water
Approach: Optimal - Two Pointer Approach
Time: O(n)
Space: O(1)
*/

var maxArea = function(height) {
    let n = height.length;
    let maxWater = 0;

    let i = 0;
    let j = n - 1;

    while (i < j) {
        let h = Math.min(height[i], height[j]);
        let w = j - i;

        let area = h * w;
        maxWater = Math.max(maxWater, area);

        if (height[i] < height[j]) {
            i++;
        } else {
            j--;
        }
    }

    return maxWater;
};