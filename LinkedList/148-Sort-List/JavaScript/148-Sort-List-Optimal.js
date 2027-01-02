/*
Problem: 148. Sort List
Approach: Optimal - Recursive Merge Sort
Time: O(N log N)
Space: O(log N) - Recursion Stack
*/

var sortList = function(head) {
    if (!head || !head.next) {
        return head;
    }

    function findMiddle(head) {
        let slow = head;
        let fast = head;

        while (fast.next && fast.next.next) {
            slow = slow.next;
            fast = fast.next.next;
        }

        return slow;
    }

    let middle = findMiddle(head);

    let left_head = head;
    let right_head = middle.next;

    middle.next = null;

    left_head = sortList(left_head);
    right_head = sortList(right_head);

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

    return merge(left_head, right_head);
};