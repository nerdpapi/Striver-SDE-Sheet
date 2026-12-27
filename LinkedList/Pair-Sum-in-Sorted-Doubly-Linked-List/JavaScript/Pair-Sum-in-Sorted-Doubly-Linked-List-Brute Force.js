/*
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Brute Force - Nested Traversal
Time: O(n^2)
Space: O(1) excluding output
*/

class Solution {
    givenSumPairs(head, target) {
        let temp1 = head;
        let result = [];

        while (temp1) {
            let temp2 = temp1.next;

            while (temp2 && temp1.data + temp2.data <= target) {
                if (temp1.data + temp2.data === target) {
                    result.push([temp1.data, temp2.data]);
                }

                temp2 = temp2.next;
            }

            temp1 = temp1.next;
        }

        return result;
    }
}