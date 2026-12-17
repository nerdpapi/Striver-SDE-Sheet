/*
Problem: Segregate Evens and Odds in a Linked List
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    divide(head) {
        if (!head) return head;

        let even = null;
        let odd = null;
        let evenHead = null;
        let oddHead = null;

        let temp = head;

        while (temp) {
            if (temp.data % 2 === 0) {
                if (!evenHead) {
                    evenHead = temp;
                    even = temp;
                } else {
                    even.next = temp;
                    even = temp;
                }
            } else {
                if (!oddHead) {
                    oddHead = temp;
                    odd = temp;
                } else {
                    odd.next = temp;
                    odd = temp;
                }
            }

            temp = temp.next;
        }

        if (!evenHead) {
            return oddHead;
        }

        if (odd) {
            odd.next = null;
        }

        even.next = oddHead;

        return evenHead;
    }
}