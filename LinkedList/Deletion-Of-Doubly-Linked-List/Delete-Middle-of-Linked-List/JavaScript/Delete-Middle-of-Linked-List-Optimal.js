/*
Problem: Delete Middle of Linked List
Approach: Optimal - Fast and Slow Pointers
Time: O(n)
Space: O(1)
*/

class Solution {
    deleteMid(head) {
        if (!head || !head.next) {
            return null;
        }

        let slow = head;
        let fast = head.next.next;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        slow.next = slow.next.next;

        return head;
    }
}