/*
Problem: 206. Reverse Linked List
Approach: Optimal - Iterative Pointer Reversal
Time: O(n)
Space: O(1)
*/

var reverseList = function(head) {
    let curr = head;
    let prev = null;

    while (curr) {
        let nextNode = curr.next;

        curr.next = prev;

        prev = curr;
        curr = nextNode;
    }

    return prev;
};