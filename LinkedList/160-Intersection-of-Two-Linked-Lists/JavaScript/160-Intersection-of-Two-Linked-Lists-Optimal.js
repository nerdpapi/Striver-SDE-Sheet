/*
Problem: 160. Intersection of Two Linked Lists
Approach: Optimal - Two Pointer Head Switching
Time: O(m + n)
Space: O(1)
*/

var getIntersectionNode = function(headA, headB) {
    let t1 = headA;
    let t2 = headB;

    while (t1 !== t2) {
        if (t1) {
            t1 = t1.next;
        } else {
            t1 = headB;
        }

        if (t2) {
            t2 = t2.next;
        } else {
            t2 = headA;
        }
    }

    return t1;
};