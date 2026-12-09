/*
Problem: Linked List Traversal
Approach: Optimal - Iterative Traversal
Time: O(n)
Space: O(1) auxiliary, O(n) including output
*/

class Solution {
    printList(head) {
        let arr = [];
        let temp = head;

        while (temp !== null) {
            arr.push(temp.data);
            temp = temp.next;
        }

        return arr;
    }
}