/*
 * Problem: Deletion at End of Linked List
 * Approach: Optimal - Iterative Traversal + Reference Update
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

class Solution {
    removeLastNode(head) {
        if (!head || !head.next) {
            return null;
        }

        let temp = head;

        while (temp.next.next !== null) {
            temp = temp.next;
        }

        temp.next = null;

        return head;
    }
}