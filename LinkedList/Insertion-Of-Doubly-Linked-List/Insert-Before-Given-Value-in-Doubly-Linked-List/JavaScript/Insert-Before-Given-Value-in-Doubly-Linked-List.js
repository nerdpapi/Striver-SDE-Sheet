/*
Problem: Insert Before Kth Node in Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

class Solution {
    insertBeforeKth(head, k, val) {
        let newNode = new Node(val);

        if (k === 1) {
            newNode.next = head;

            if (head) {
                head.prev = newNode;
            }

            return newNode;
        }

        let temp = head;
        let cnt = 1;

        while (temp) {
            if (cnt === k) {
                newNode.next = temp;
                newNode.prev = temp.prev;

                temp.prev.next = newNode;
                temp.prev = newNode;

                break;
            }

            temp = temp.next;
            cnt++;
        }

        return head;
    }
}