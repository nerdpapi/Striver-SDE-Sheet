/*
Problem: 206. Reverse Linked List
Approach: Recursive - Backtracking
Time: O(n)
Space: O(n) - Recursion Stack
*/

var reverseList = function(head) {
    if (!head || !head.next) {
        return head;
    }

    let newHead = reverseList(head.next);

    let front = head.next;
    front.next = head;
    head.next = null;

    return newHead;
};