/*
Problem: Delete Tail of Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    delTail(head) {
        if (!head || !head.next) {
            return null;
        }

        let temp = head;

        while (temp.next) {
            temp = temp.next;
        }

        temp.prev.next = null;
        temp.prev = null;

        return head;
    }
}