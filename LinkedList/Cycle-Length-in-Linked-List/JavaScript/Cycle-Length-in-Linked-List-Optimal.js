/*
Problem: Cycle Length in Linked List
Approach: Optimal - Floyd's Cycle Detection Algorithm
Time: O(n)
Space: O(1)
*/

class Solution {
    lengthOfLoop(head) {
        let slow = head;
        let fast = head;

        while (fast && fast.next) {
            slow = slow.next;
            fast = fast.next.next;

            if (slow === fast) {
                let cnt = 1;
                fast = fast.next;

                while (fast !== slow) {
                    cnt++;
                    fast = fast.next;
                }

                return cnt;
            }
        }

        return 0;
    }
}