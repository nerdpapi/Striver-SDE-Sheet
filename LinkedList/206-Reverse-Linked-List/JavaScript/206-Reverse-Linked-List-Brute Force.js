/*
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Brute Force - Array and Sorting
Time: O(n log n)
Space: O(n)
*/

class Solution {
    segregate(head) {
        if (!head) return head;

        let arr = [];
        let temp = head;

        // Store node values in an array
        while (temp) {
            arr.push(temp.data);
            temp = temp.next;
        }

        // Sort the array
        arr.sort((a, b) => a - b);

        // Overwrite node values
        temp = head;
        let i = 0;

        while (temp) {
            temp.data = arr[i];
            temp = temp.next;
            i++;
        }

        return head;
    }
}