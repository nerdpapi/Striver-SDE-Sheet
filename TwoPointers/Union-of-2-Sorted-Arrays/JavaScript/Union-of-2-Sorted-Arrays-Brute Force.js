/*
Problem: Union of 2 Sorted Arrays
Approach: Brute Force - Set and Sorting
Time: O(m + n + k log k)
Space: O(k)
*/

class Solution {
    findUnion(a, b) {
        let set1 = new Set();

        for (let i = 0; i < a.length; i++) {
            set1.add(a[i]);
        }

        for (let i = 0; i < b.length; i++) {
            set1.add(b[i]);
        }

        return Array.from(set1).sort((a, b) => a - b);
    }
}