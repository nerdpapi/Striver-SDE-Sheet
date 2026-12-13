/*
Problem: Delete at Position in a Doubly Linked List
Approach: Optimal - Bidirectional Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    delPos(head, k) {
        if (!head || k <= 0) {
            return head;
        }

        if (k === 1) {
            let temp = head;
            head = head.next;

            if (head) {
                head.prev = null;
            }

            temp.next = null;
            return head;
        }

        let temp = head;
        let cnt = 1;

        while (temp) {
            if (cnt === k) {
                temp.prev.next = temp.next;

                if (temp.next) {
                    temp.next.prev = temp.prev;
                }

                temp.next = null;
                temp.prev = null;
                break;
            }

            temp = temp.next;
            cnt++;
        }

        return head;
    }
}