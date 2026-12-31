/*
Problem: 206. Reverse Linked List
Approach: Brute Force - Using Stack
Time: O(n)
Space: O(n)
*/

var reverseList = function(head) {
    let temp = head;
    let stack = [];

    while (temp) {
        stack.push(temp.val);
        temp = temp.next;
    }

    temp = head;

    while (temp) {
        temp.val = stack.pop();
        temp = temp.next;
    }

    return head;
};