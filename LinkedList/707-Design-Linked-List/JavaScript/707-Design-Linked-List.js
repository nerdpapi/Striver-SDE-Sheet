/*
Problem: Insertion Before the Value X
Approach: Iterative Traversal - Single Pointer
Time: O(n)
Space: O(1)
*/

class Solution {
    insertBeforeValue(head, x, val) {
        if (!head) {
            return head;
        }

        let newNode = new Node(val);

        if (head.data === x) {
            newNode.next = head;
            return newNode;
        }

        let temp = head;

        while (temp.next) {
            if (temp.next.data === x) {
                newNode.next = temp.next;
                temp.next = newNode;
                break;
            }

            temp = temp.next;
        }

        return head;
    }
}