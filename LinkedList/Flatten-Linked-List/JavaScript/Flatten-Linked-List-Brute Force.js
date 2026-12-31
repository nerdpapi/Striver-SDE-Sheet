/*
Problem: Flatten Linked List
Approach: Brute Force - Array and Sorting
Time: O(N log N)
Space: O(N)
*/

class Solution {
    flatten(head) {
        if (!head) {
            return null;
        }

        let temp = head;
        let arr = [];

        while (temp) {
            arr.push(temp.data);

            let t2 = temp.bottom;

            while (t2) {
                arr.push(t2.data);
                t2 = t2.bottom;
            }

            temp = temp.next;
        }

        arr.sort((a, b) => a - b);

        let newHead = new Node(arr[0]);
        let mover = newHead;

        for (let i = 1; i < arr.length; i++) {
            let nextNode = new Node(arr[i]);
            mover.bottom = nextNode;
            mover = mover.bottom;
        }

        return newHead;
    }
}