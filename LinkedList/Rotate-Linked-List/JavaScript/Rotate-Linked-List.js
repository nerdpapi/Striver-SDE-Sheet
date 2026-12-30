/*
Problem: Rotate Linked List
Approach: Brute Force - Repeated Left Rotation
Time: O(n + k)
Space: O(1)
*/

class Solution {
    rotate(head, k) {
        if (!head || !head.next || !k) {
            return head;
        }

        let tail = head;

        while (tail.next) {
            tail = tail.next;
        }

        for (let i = 0; i < k; i++) {
            let temp = head;
            head = head.next;

            temp.next = null;
            tail.next = temp;
            tail = temp;
        }

        return head;
    }
}