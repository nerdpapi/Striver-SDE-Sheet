/*
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Better - Counting and Overwriting
Time: O(n)
Space: O(1)
*/

class Solution {
    segregate(head) {
        if (!head) return head;

        let cnt0 = 0;
        let cnt1 = 0;
        let cnt2 = 0;

        let temp = head;

        while (temp) {
            if (temp.data === 0) {
                cnt0++;
            } else if (temp.data === 1) {
                cnt1++;
            } else {
                cnt2++;
            }

            temp = temp.next;
        }

        temp = head;

        while (temp) {
            if (cnt0) {
                temp.data = 0;
                cnt0--;
            } else if (cnt1) {
                temp.data = 1;
                cnt1--;
            } else {
                temp.data = 2;
                cnt2--;
            }

            temp = temp.next;
        }

        return head;
    }
}