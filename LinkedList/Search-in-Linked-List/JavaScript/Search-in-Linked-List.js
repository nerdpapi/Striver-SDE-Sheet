/*
Problem: Search in Linked List
Approach: Optimal - Linear Search
Time: O(n)
Space: O(1)
*/

class Solution {
    searchKey(head, key) {
        let temp = head;

        while (temp !== null) {
            if (temp.data === key) {
                return true;
            }

            temp = temp.next;
        }

        return false;
    }
}