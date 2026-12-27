/*
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Optimal - Two Pointers
Time: O(n)
Space: O(1) excluding output
*/

class Solution {
    givenSumPairs(head, target) {
        if (!head) {
            return [];
        }

        let left = head;

        function findTail(head) {
            if (!head) {
                return null;
            }

            let temp = head;

            while (temp.next) {
                temp = temp.next;
            }

            return temp;
        }

        let right = findTail(head);
        let result = [];

        while (left.data < right.data) {
            let total = left.data + right.data;

            if (total === target) {
                result.push([left.data, right.data]);
                left = left.next;
                right = right.prev;

            } else if (total > target) {
                right = right.prev;

            } else {
                left = left.next;
            }
        }

        return result;
    }
}