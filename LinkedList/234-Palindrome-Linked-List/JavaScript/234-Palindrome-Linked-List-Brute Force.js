/*
Problem: 234. Palindrome Linked List
Approach: Brute Force - Using Stack
Time: O(n)
Space: O(n)
*/

var isPalindrome = function(head) {
    let temp = head;
    let stack = [];

    while (temp) {
        stack.push(temp.val);
        temp = temp.next;
    }

    temp = head;

    while (temp) {
        if (temp.val !== stack.pop()) {
            return false;
        }

        temp = temp.next;
    }

    return true;
};