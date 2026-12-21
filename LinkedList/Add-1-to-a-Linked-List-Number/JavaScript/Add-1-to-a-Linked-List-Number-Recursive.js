/*
Problem: Add 1 to a Linked List Number
Approach: Recursive - Carry Propagation
Time: O(n)
Space: O(n) - Recursion Stack
*/

class Solution {
    addOne(head) {

        function helper(temp) {
            if (!temp) {
                return 1;
            }

            let carry = helper(temp.next);

            let total = temp.data + carry;

            temp.data = total % 10;
            carry = Math.floor(total / 10);

            return carry;
        }

        let carry = helper(head);

        if (carry) {
            let newHead = new Node(carry);
            newHead.next = head;

            return newHead;
        }

        return head;
    }
}