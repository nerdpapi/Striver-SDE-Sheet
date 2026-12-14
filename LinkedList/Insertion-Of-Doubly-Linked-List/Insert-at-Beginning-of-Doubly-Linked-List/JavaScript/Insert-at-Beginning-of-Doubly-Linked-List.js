/*
Problem: Insert at Beginning of Doubly Linked List
Approach: Optimal - Direct Pointer Manipulation
Time: O(1)
Space: O(1)
*/

class Solution {
    insertAtFront(head, val) {
        let newHead = new Node(val, head, null);

        if (head) {
            head.prev = newHead;
        }

        return newHead;
    }
}