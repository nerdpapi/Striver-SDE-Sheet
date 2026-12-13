/*
Problem: Delete a Given Node in Linked List
Approach: Two Pointer Traversal
Time: O(n)
Space: O(1)
*/

class Solution {
    deleteNode(head, val) {
        if (!head) {
            return head;
        }

        if (head.val === val) {
            return head.next;
        }

        let temp = head;
        let prev = null;

        while (temp) {
            if (temp.val === val) {
                prev.next = temp.next;
                break;
            }

            prev = temp;
            temp = temp.next;
        }

        return head;
    }
}