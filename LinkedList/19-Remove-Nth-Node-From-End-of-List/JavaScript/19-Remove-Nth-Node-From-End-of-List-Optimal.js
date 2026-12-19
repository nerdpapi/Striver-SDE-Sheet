/*
Problem: 328. Odd Even Linked List
Approach: Optimal - In-place Odd Even Pointer Manipulation
Time: O(n)
Space: O(1)
*/

var oddEvenList = function(head) {
    if (!head) return head;

    let odd = head;
    let even = head.next;
    let evenHead = head.next;

    while (even && even.next) {
        odd.next = odd.next.next;
        even.next = even.next.next;

        odd = odd.next;
        even = even.next;
    }

    odd.next = evenHead;

    return head;
};