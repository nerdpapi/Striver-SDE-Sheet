/*
Problem: Insert After Given Value in Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    insertAfterValue(head, val, x) {
        if (!head) return head;

        let newNode = new Node(x);
        let temp = head;

        while (temp) {
            if (temp.data === val) {
                newNode.next = temp.next;
                newNode.prev = temp;

                if (temp.next) {
                    temp.next.prev = newNode;
                }

                temp.next = newNode;
                break;
            }

            temp = temp.next;
        }

        return head;
    }
}