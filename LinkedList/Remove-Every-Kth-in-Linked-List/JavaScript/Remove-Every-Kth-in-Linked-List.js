/*
 * Problem: Remove K'th in Linked List
 * Approach: Optimal - Iterative Traversal + Counter Reset
 *
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */

class Solution {
    deleteK(head, k) {
        if (!head) {
            return head;
        }

        if (k === 1) {
            return null;
        }

        let temp = head;
        let prev = null;
        let cnt = 1;

        while (temp) {
            if (cnt === k) {
                prev.next = temp.next;
                cnt = 0;
            } else {
                prev = temp;
            }

            temp = temp.next;
            cnt++;
        }

        return head;
    }
}