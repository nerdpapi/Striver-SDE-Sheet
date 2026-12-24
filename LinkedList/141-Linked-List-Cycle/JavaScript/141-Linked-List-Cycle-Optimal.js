/*
Problem: 141. Linked List Cycle
Approach: Optimal - Floyd's Cycle Detection Algorithm
Time: O(n)
Space: O(1)
*/

var hasCycle = function(head) {
    let fast = head;
    let slow = head;

    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;

        if (slow === fast) {
            return true;
        }
    }

    return false;
};