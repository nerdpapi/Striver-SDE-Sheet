/*
Problem: Linked List Insertion At Beginning
Approach: Optimal - Head Pointer Manipulation
Time: O(1)
Space: O(1)
*/

class Solution {
    insertAtFront(head, x) {
        let temp = new Node(x);
        temp.next = head;
        head = temp;

        return head;
    }
}