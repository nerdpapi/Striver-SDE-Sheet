/*
Problem: 31. Next Permutation
Approach: Brute Force - Backtracking
Time: O(n! * n * log(n!))
Space: O(n! * n)
*/

var nextPermutation = function(nums) {
    let permutations = [];
    let n = nums.length;

    function generate(index) {
        if (index === n) {
            permutations.push([...nums]);
            return;
        }

        for (let i = index; i < n; i++) {
            [nums[index], nums[i]] = [nums[i], nums[index]];

            generate(index + 1);

            // Backtrack
            [nums[index], nums[i]] = [nums[i], nums[index]];
        }
    }

    generate(0);

    // Sort permutations lexicographically
    permutations.sort((a, b) => {
        for (let i = 0; i < n; i++) {
            if (a[i] !== b[i]) {
                return a[i] - b[i];
            }
        }
        return 0;
    });

    // Find the first strictly greater permutation
    let next = permutations.find(arr => {
        for (let i = 0; i < n; i++) {
            if (arr[i] !== nums[i]) {
                return arr[i] > nums[i];
            }
        }
        return false;
    });

    // If no greater permutation exists
    if (!next) {
        next = permutations[0];
    }

    for (let i = 0; i < n; i++) {
        nums[i] = next[i];
    }
};