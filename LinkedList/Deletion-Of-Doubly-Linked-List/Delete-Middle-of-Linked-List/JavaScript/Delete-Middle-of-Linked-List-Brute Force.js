/*
Problem: Delete Middle of Linked List
Approach: Brute Force - Two Pass Traversal
Time: O(n)
Space: O(1)
*/

class Solution {
    deleteMid(head) {
        if (!head || !head.next) {
            return null;
        }

        let temp = head;
        let n = 0;

        while (temp) {
            n++;
            temp = temp.next;
        }

        temp = head;
        let result = Math.floor(n / 2);

        while (temp) {
            result--;

            if (!result) {
                temp.next = temp.next.next;
                break;
            }

            temp = temp.next;
        }

        return head;
    }
}