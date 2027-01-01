/*
Problem: 160. Intersection of Two Linked Lists
Approach: Optimal - Length Difference and Pointer Alignment
Time: O(m + n)
Space: O(1)
*/

var getIntersectionNode = function(headA, headB) {
    let t1 = headA;
    let t2 = headB;

    let n1 = 0;
    let n2 = 0;

    while (t1) {
        n1++;
        t1 = t1.next;
    }

    while (t2) {
        n2++;
        t2 = t2.next;
    }

    function intPoint(t1, t2, d) {
        while (d) {
            d--;
            t2 = t2.next;
        }

        while (t1 !== t2) {
            t1 = t1.next;
            t2 = t2.next;
        }

        return t1;
    }

    if (n1 < n2) {
        return intPoint(headA, headB, n2 - n1);
    } else {
        return intPoint(headB, headA, n1 - n2);
    }
};