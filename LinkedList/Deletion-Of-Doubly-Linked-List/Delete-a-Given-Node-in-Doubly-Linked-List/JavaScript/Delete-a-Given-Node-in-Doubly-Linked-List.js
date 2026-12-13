/*
Problem: Delete a Given Node in Doubly Linked List
Approach: Optimal - Bidirectional Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    deleteNode(head, val) {
        if (!head) {
            return head;
        }

        if (head.val === val) {
            let temp = head;
            head = head.next;

            if (head) {
                head.prev = null;
            }

            temp.next = null;
            return head;
        }

        let temp = head;

        while (temp) {
            if (temp.val === val) {
                temp.prev.next = temp.next;

                if (temp.next) {
                    temp.next.prev = temp.prev;
                }

                temp.next = null;
                temp.prev = null;
                break;
            }

            temp = temp.next;
        }

        return head;
    }
}