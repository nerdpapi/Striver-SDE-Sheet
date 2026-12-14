/*
Problem: Insert Before Tail of Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    insertBeforeTail(head, val) {
        let newNode = new Node(val);

        if (!head) {
            return newNode;
        }

        if (!head.next) {
            newNode.next = head;
            head.prev = newNode;
            return newNode;
        }

        let temp = head;

        while (temp.next) {
            temp = temp.next;
        }

        newNode.next = temp;
        newNode.prev = temp.prev;

        temp.prev.next = newNode;
        temp.prev = newNode;

        return head;
    }
}