/*
Problem: Flatten Linked List
Approach: Recursive Merging and Pointer Manipulation
Time: O(N * k) worst case
Space: O(k) - Recursion Stack
*/

class Solution {
    flatten(head) {

        function merge(list1, list2) {
            let dummy = new Node(-1);
            let temp = dummy;

            let t1 = list1;
            let t2 = list2;

            while (t1 && t2) {
                if (t1.data <= t2.data) {
                    temp.bottom = t1;
                    t1 = t1.bottom;
                } else {
                    temp.bottom = t2;
                    t2 = t2.bottom;
                }

                temp = temp.bottom;
                temp.next = null;
            }

            if (t1) {
                temp.bottom = t1;
            } else {
                temp.bottom = t2;
            }

            return dummy.bottom;
        }

        if (!head || !head.next) {
            return head;
        }

        let merged = this.flatten(head.next);

        head.next = null;

        return merge(head, merged);
    }
}