/*
Problem: Add Number Linked Lists
Approach: Optimal - Linked List Reversal and Carry Simulation
Time: O(n + m)
Space: O(1) Auxiliary, O(max(n, m)) Output
*/

class Solution {
    addTwoLists(head1, head2) {

        function reverse(head) {
            let curr = head;
            let prev = null;

            while (curr) {
                let nextNode = curr.next;
                curr.next = prev;
                prev = curr;
                curr = nextNode;
            }

            return prev;
        }

        let t1 = reverse(head1);
        let t2 = reverse(head2);

        let dummy = new Node(0);
        let curr = dummy;
        let carry = 0;

        while (t1 || t2 || carry) {
            let total = carry;

            if (t1) {
                total += t1.data;
                t1 = t1.next;
            }

            if (t2) {
                total += t2.data;
                t2 = t2.next;
            }

            let digit = total % 10;
            carry = Math.floor(total / 10);

            let newNode = new Node(digit);
            curr.next = newNode;
            curr = curr.next;
        }

        let head = reverse(dummy.next);

        while (head && head.data === 0 && head.next) {
            head = head.next;
        }

        return head;
    }
}