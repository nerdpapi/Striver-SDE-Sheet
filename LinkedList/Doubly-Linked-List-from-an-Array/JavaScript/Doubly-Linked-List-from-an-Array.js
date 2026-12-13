/*
Problem: Doubly Linked List from an Array
Approach: Optimal - Iterative Node Creation
Time: O(n)
Space: O(n) for nodes, O(1) auxiliary
*/

class Solution {
    createDLL(arr) {
        if (arr.length === 0) {
            return null;
        }

        let n = arr.length;
        let head = new Node(arr[0]);
        let mover = head;

        for (let i = 1; i < n; i++) {
            let temp = new Node(arr[i]);
            mover.next = temp;
            temp.prev = mover;
            mover = temp;
        }

        return head;
    }
}