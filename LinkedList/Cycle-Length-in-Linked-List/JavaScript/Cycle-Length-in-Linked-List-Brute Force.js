/*
Problem: 141. Linked List Cycle
Approach: Brute Force - Hashing Using Set
Time: O(n) average
Space: O(n)
*/

var hasCycle = function(head) {
    let seen = new Set();
    let temp = head;

    while (temp) {
        if (seen.has(temp)) {
            return true;
        }

        seen.add(temp);
        temp = temp.next;
    }

    return false;
};