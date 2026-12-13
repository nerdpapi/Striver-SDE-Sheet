/*
Problem: Delete Head of Doubly Linked List
Approach: Optimal - Pointer Manipulation
Time: O(1)
Space: O(1)
*/

class Solution {
    deleteHead(head) {
        if (!head || head.next === null) {
            return null;
        }

        let temp = head;
        head = head.next;
        head.prev = null;
        temp.next = null;

        return head;
    }
}