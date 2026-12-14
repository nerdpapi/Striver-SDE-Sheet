/*
Problem: Insert a Node in Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    insertAtPos(head, p, x) {
        if (!head) {
            return head;
        }

        let newNode = new Node(x);
        let temp = head;
        let cnt = 0;

        while (temp) {
            if (cnt === p) {
                newNode.next = temp.next;
                newNode.prev = temp;

                if (temp.next) {
                    temp.next.prev = newNode;
                }

                temp.next = newNode;
                break;
            }

            temp = temp.next;
            cnt++;
        }

        return head;
    }
}