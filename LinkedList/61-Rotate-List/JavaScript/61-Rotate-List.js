/*
Problem: 25. Reverse Nodes in k-Group
Approach: Optimal - Group Reversal and Pointer Manipulation
Time: O(n)
Space: O(1)
*/

var reverseKGroup = function(head, k) {

    function reverse(head) {
        let curr = head;
        let prev = null;

        while (curr) {
            let nextNode = curr.next;
            curr.next = prev;
            prev = curr;
            curr = nextNode;
        }

        return prev;
    }

    function findKth(head, k) {
        let cnt = 0;
        let temp = head;

        while (temp) {
            cnt++;

            if (cnt === k) {
                return temp;
            }

            temp = temp.next;
        }

        return null;
    }

    let temp = head;
    let prevNode = null;

    while (temp) {
        let kthNode = findKth(temp, k);

        if (!kthNode) {
            if (prevNode) {
                prevNode.next = temp;
            }
            break;
        }

        let nextNode = kthNode.next;
        kthNode.next = null;

        reverse(temp);

        if (temp === head) {
            head = kthNode;
        } else {
            prevNode.next = kthNode;
        }

        prevNode = temp;
        temp = nextNode;
    }

    return head;
};