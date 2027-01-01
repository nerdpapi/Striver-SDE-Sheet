/*
Problem: 23. Merge k Sorted Lists
Approach: Better - Sequential Merging
Time: O(k + N * k)
Space: O(1)
*/

var mergeKLists = function(lists) {
    if (lists.length === 0) {
        return null;
    }

    function merge(list1, list2) {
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
    }

    let head = lists[0];

    for (let i = 1; i < lists.length; i++) {
        head = merge(head, lists[i]);
    }

    return head;
};