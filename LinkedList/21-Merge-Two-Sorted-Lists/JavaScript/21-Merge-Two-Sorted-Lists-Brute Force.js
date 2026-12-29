/*
Problem: 19. Remove Nth Node From End of List
Approach: Brute Force - Two Pass Traversal
Time: O(n)
Space: O(1)
*/

var removeNthFromEnd = function(head, n) {
    let cnt = 0;
    let temp = head;

    while (temp) {
        cnt++;
        temp = temp.next;
    }

    if (cnt === n) {
        return head.next;
    }

    let res = cnt - n;
    temp = head;

    while (temp) {
        res--;

        if (res === 0) {
            break;
        }

        temp = temp.next;
    }

    temp.next = temp.next.next;

    return head;
};