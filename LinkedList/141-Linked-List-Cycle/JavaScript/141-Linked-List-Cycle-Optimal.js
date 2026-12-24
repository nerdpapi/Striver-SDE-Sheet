/*
Problem: 19. Remove Nth Node From End of List
Approach: Optimal - Fast and Slow Pointers
Time: O(n)
Space: O(1)
*/

var removeNthFromEnd = function(head, n) {
    let fast = head;

    for (let i = 0; i < n; i++) {
        fast = fast.next;
    }

    if (!fast) {
        return head.next;
    }

    let slow = head;

    while (fast.next) {
        slow = slow.next;
        fast = fast.next;
    }

    slow.next = slow.next.next;

    return head;
};