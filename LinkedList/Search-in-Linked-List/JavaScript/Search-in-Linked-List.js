/*
Problem: Length of Linked List
Approach: Optimal - Iterative Traversal
Time: O(n)
Space: O(1)
*/

class Solution {
    getCount(head) {
        let cnt = 0;
        let temp = head;

        while (temp !== null) {
            temp = temp.next;
            cnt++;
        }

        return cnt;
    }
}