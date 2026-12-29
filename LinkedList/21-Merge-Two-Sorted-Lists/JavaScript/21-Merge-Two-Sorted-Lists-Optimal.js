/*
Problem: 21. Merge Two Sorted Lists
Approach: Optimal - Two Pointers and Dummy Node
Time: O(n + m)
Space: O(1)
*/

var mergeTwoLists = function(list1, list2) {
    let t1 = list1;
    let t2 = list2;

    let dummy = new ListNode(-1);
    let temp = dummy;

    while (t1 && t2) {
        if (t1.val <= t2.val) {
            temp.next = t1;
            t1 = t1.next;
        } else {
            temp.next = t2;
            t2 = t2.next;
        }

        temp = temp.next;
    }

    if (t1) {
        temp.next = t1;
    } else {
        temp.next = t2;
    }

    return dummy.next;
};