/*
Problem: Add 1 to a Linked List Number
Approach: Optimal - Reverse and Carry Propagation
Time: O(n)
Space: O(1)
*/

class Solution {
    addOne(head) {

        function reverse(head) {
            let curr = head;
            let prev = null;

            while (curr) {
                let newNode = curr.next;
                curr.next = prev;
                prev = curr;
                curr = newNode;
            }

            return prev;
        }

        head = reverse(head);

        let carry = 1;
        let temp = head;
        let prev = null;

        while (temp) {
            let total = temp.data + carry;

            temp.data = total % 10;
            carry = Math.floor(total / 10);

            prev = temp;
            temp = temp.next;
        }

        if (carry) {
            prev.next = new Node(carry);
        }

        head = reverse(head);

        return head;
    }
}