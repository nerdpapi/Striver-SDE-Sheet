/*
Problem: Insert Before Given Value in Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    insertBeforeValue(head, val, x) {
        if (!head) return head;

        let newNode = new Node(x);

        if (head.data === val) {
            newNode.next = head;
            head.prev = newNode;
            return newNode;
        }

        let temp = head;

        while (temp) {
            if (temp.data === val) {
                newNode.next = temp;
                newNode.prev = temp.prev;

                temp.prev.next = newNode;
                temp.prev = newNode;

                break;
            }

            temp = temp.next;
        }

        return head;
    }
}