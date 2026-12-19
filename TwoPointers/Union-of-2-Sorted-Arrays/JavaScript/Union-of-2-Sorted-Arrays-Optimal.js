/*
Problem: Union of 2 Sorted Arrays
Approach: Optimal - Two Pointer Approach
Time: O(m + n)
Space: O(1) auxiliary, O(k) output
*/

class Solution {
    findUnion(a, b) {
        let m = a.length;
        let n = b.length;

        let i = 0;
        let j = 0;

        let union = [];

        while (i < m && j < n) {
            if (a[i] <= b[j]) {
                if (union.length === 0 ||
                    union[union.length - 1] !== a[i]) {
                    union.push(a[i]);
                }

                i++;
            } else {
                if (union.length === 0 ||
                    union[union.length - 1] !== b[j]) {
                    union.push(b[j]);
                }

                j++;
            }
        }

        // Remaining elements of a
        while (i < m) {
            if (union.length === 0 ||
                union[union.length - 1] !== a[i]) {
                union.push(a[i]);
            }

            i++;
        }

        // Remaining elements of b
        while (j < n) {
            if (union.length === 0 ||
                union[union.length - 1] !== b[j]) {
                union.push(b[j]);
            }

            j++;
        }

        return union;
    }
}