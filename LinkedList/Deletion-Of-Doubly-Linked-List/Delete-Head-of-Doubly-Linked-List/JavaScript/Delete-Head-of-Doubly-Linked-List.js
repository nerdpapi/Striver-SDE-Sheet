/*
Problem: 203. Remove Linked List Elements
Approach: Optimal - Iterative Deletion Using Pointers
Time: O(n)
Space: O(1)
*/

var removeElements = function(head, val) {
    if (!head) {
        return null;
    }

    while (head && head.val === val) {
        head = head.next;
    }

    let temp = head;
    let prev = null;

    while (temp) {
        if (temp.val === val) {
            prev.next = prev.next.next;
        } else {
            prev = temp;
        }

        temp = temp.next;
    }

    return head;
};