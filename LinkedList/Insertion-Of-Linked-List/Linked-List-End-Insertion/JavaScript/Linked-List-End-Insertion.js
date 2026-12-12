/*
Problem: Linked List End Insertion
Approach: Iterative Traversal
Time: O(n)
Space: O(1)
*/

class Solution {
    insertAtEnd(head, x) {
        let newNode = new Node(x);
        let temp = head;

        if (!head) {
            return newNode;
        }

        while (temp.next) {
            temp = temp.next;
        }

        temp.next = newNode;

        return head;
    }
}