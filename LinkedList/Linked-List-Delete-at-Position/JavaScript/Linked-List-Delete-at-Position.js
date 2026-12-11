/*
 * Problem: Linked List Delete at Position
 * Approach: Optimal - Iterative Traversal + Reference Update
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

class Solution {
    deleteNode(head, x) {
        if (!head) {
            return head;
        }

        if (x === 1) {
            return head.next;
        }

        let temp = head;
        let count = 1;
        let prev = null;

        while (temp) {
            if (count === x) {
                prev.next = prev.next.next;
                break;
            }

            prev = temp;
            temp = temp.next;
            count += 1;
        }

        return head;
    }
}