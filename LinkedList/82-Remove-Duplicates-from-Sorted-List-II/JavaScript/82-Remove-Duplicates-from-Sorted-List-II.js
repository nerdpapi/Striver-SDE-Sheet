/*
Problem: 82. Remove Duplicates from Sorted List II
Approach: Optimal - Dummy Node and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

var deleteDuplicates = function(head) {
    let dummy = new ListNode(0);
    dummy.next = head;

    let temp = head;
    let prev = dummy;

    while (temp && temp.next) {
        if (temp.val === temp.next.val) {
            while (temp.next && temp.val === temp.next.val) {
                temp = temp.next;
            }

            prev.next = temp.next;

        } else {
            prev = temp;
        }

        temp = temp.next;
    }

    return dummy.next;
};