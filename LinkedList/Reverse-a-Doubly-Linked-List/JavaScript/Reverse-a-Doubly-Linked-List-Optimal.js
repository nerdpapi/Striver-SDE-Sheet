/*
Problem: Reverse a Doubly Linked List
Approach: Optimal - In-place Pointer Reversal
Time: O(n)
Space: O(1)
*/

class Solution {
    reverse(head) {
        if (!head || !head.next) {
            return head;
        }

        let curr = head;
        let prev = null;

        while (curr) {
            let nextNode = curr.next;

            curr.next = prev;
            curr.prev = nextNode;

            prev = curr;
            curr = nextNode;
        }

        return prev;
    }
}