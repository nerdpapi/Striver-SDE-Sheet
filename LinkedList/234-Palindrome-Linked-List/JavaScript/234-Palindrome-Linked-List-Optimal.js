/*
Problem: 234. Palindrome Linked List
Approach: Optimal - Fast Slow Pointers and Reversal
Time: O(n)
Space: O(1)
*/

var isPalindrome = function(head) {
    if (!head || !head.next) {
        return true;
    }

    function reverse(head) {
        let curr = head;
        let prev = null;

        while (curr) {
            let newNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = newNode;
        }

        return prev;
    }

    let fast = head;
    let slow = head;

    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    let newHead = reverse(slow.next);

    let first = head;
    let second = newHead;

    while (second) {
        if (first.val !== second.val) {
            reverse(newHead);
            return false;
        }

        first = first.next;
        second = second.next;
    }

    reverse(newHead);

    return true;
};