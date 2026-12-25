/*
Problem: Cycle Length in Linked List
Approach: Brute Force - Hashing Using Map
Time: O(n) average
Space: O(n)
*/

class Solution {
    lengthOfLoop(head) {
        let seen = new Map();
        let temp = head;
        let cnt = 0;

        while (temp) {
            cnt++;

            if (seen.has(temp)) {
                return cnt - seen.get(temp);
            }

            seen.set(temp, cnt);
            temp = temp.next;
        }

        return 0;
    }
}