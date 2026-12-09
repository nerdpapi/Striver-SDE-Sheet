
/*
 * Problem: Array to Linked List
 * Approach: Optimal - Iterative Node Creation
 *
 * Time Complexity: O(n)
 * Space Complexity: O(n) including output
 * Auxiliary Space Complexity: O(1)
 */

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class Solution {
    arrayToList(arr) {
        let head = new Node(arr[0]);
        let mover = head;

        for (let i = 1; i < arr.length; i++) {
            let temp = new Node(arr[i]);
            mover.next = temp;
            mover = mover.next;
        }

        return head;
    }
}
