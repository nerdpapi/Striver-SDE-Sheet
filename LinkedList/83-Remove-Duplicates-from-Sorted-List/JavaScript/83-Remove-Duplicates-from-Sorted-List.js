/*
Problem: 83. Remove Duplicates from Sorted List
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
*/

var deleteDuplicates = function(head) {
    let temp = head;

    while (temp && temp.next) {
        while (temp.next && temp.val === temp.next.val) {
            temp.next = temp.next.next;
        }

        temp = temp.next;
    }

    return head;
};