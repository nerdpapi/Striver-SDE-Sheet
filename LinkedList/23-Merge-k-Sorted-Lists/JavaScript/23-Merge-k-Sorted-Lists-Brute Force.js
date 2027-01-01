/*
Problem: 160. Intersection of Two Linked Lists
Approach: Brute Force - Nested Traversal
Time: O(m * n)
Space: O(1)
*/

var getIntersectionNode = function(headA, headB) {
    let t1 = headA;

    while (t1) {
        let t2 = headB;

        while (t2) {
            if (t1 === t2) {
                return t1;
            }

            t2 = t2.next;
        }

        t1 = t1.next;
    }

    return null;
};