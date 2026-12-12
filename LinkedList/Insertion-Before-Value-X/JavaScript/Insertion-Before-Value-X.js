/*
Problem: Insert in a Singly Linked List
Approach: Iterative Traversal - Single Pointer
Time: O(n)
Space: O(1)
*/

class Solution {
    insertPos(head, pos, val) {
        let newNode = new Node(val);

        if (!head) {
            if (pos === 1) {
                return newNode;
            } else {
                return null;
            }
        }

        if (pos === 1) {
            let temp = newNode;
            temp.next = head;
            return temp;
        }

        let cnt = 1;
        let temp = head;

        while (temp) {
            if (cnt === pos - 1) {
                newNode.next = temp.next;
                temp.next = newNode;
                break;
            }

            temp = temp.next;
            cnt++;
        }

        return head;
    }
}