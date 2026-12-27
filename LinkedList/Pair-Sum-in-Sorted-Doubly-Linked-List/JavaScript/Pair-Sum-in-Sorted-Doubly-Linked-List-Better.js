/*
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Better - Hashing Using Set
Time: O(n) average
Space: O(n) excluding output
*/

class Solution {
    givenSumPairs(head, target) {
        if (!head) {
            return [];
        }

        let temp = head;

        while (temp.next) {
            temp = temp.next;
        }

        let seen = new Set();
        let result = [];

        while (temp) {
            let complement = target - temp.data;

            if (seen.has(complement)) {
                result.push([temp.data, complement]);
            }

            seen.add(temp.data);
            temp = temp.prev;
        }

        result.reverse();

        return result;
    }
}