/*
Problem: Delete All Occurrences in DLL
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    deleteAllOccurOfX(head, x) {
        let temp = head;

        while (temp) {
            if (temp.data === x) {
                if (temp === head) {
                    head = head.next;
                }

                let prev = temp.prev;
                let front = temp.next;

                if (prev) {
                    prev.next = front;
                }

                if (front) {
                    front.prev = prev;
                }

                temp = front;

            } else {
                temp = temp.next;
            }
        }

        return head;
    }
}