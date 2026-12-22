/*
Problem: 160. Intersection of Two Linked Lists
Approach: Better - Hashing Using Set
Time: O(m + n)
Space: O(m)
*/

var getIntersectionNode = function(headA, headB) {
    let empty_set = new Set();

    let temp1 = headA;

    while (temp1) {
        empty_set.add(temp1);
        temp1 = temp1.next;
    }

    let temp2 = headB;

    while (temp2) {
        if (empty_set.has(temp2)) {
            return temp2;
        }

        temp2 = temp2.next;
    }

    return null;
};