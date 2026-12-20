/*
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    segregate(head) {
        if (!head) return head;

        let zeroHead = null;
        let oneHead = null;
        let twoHead = null;

        let zero = null;
        let one = null;
        let two = null;

        let temp = head;

        while (temp) {
            if (temp.data === 0) {
                if (!zeroHead) {
                    zeroHead = temp;
                    zero = temp;
                } else {
                    zero.next = temp;
                    zero = temp;
                }
            } else if (temp.data === 1) {
                if (!oneHead) {
                    oneHead = temp;
                    one = temp;
                } else {
                    one.next = temp;
                    one = temp;
                }
            } else {
                if (!twoHead) {
                    twoHead = temp;
                    two = temp;
                } else {
                    two.next = temp;
                    two = temp;
                }
            }

            temp = temp.next;
        }

        if (two) {
            two.next = null;
        }

        if (!zero) {
            if (!one) {
                return twoHead;
            }

            one.next = twoHead;
            return oneHead;
        }

        if (!one) {
            zero.next = twoHead;
            return zeroHead;
        }

        if (!two) {
            zero.next = oneHead;
            one.next = null;
            return zeroHead;
        }

        zero.next = oneHead;
        one.next = twoHead;

        return zeroHead;
    }
}