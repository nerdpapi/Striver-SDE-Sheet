/*
Problem: 61. Rotate List
Approach: Optimal - Circular Linked List
Time: O(n)
Space: O(1)
*/

var rotateRight = function(head, k) {
    if (!head || !head.next || !k) {
        return head;
    }

    let length = 1;
    let tail = head;

    while (tail.next) {
        length++;
        tail = tail.next;
    }

    if (k % length === 0) {
        return head;
    }

    k = k % length;
    tail.next = head;

    function findKth(head, k) {
        let cnt = 1;
        let temp = head;

        while (temp) {
            if (cnt === k) {
                return temp;
            }

            cnt++;
            temp = temp.next;
        }

        return null;
    }

    let newLastNode = findKth(head, length - k);

    head = newLastNode.next;
    newLastNode.next = null;

    return head;
};