/*
Problem: 328. Odd Even Linked List
Approach: Brute Force - Array Based Segregation
Time: O(n)
Space: O(n)
*/

var oddEvenList = function(head) {
    if (!head) return head;

    let arr = [];
    let temp = head;

    // Collect odd-positioned nodes
    while (temp && temp.next) {
        arr.push(temp.val);
        temp = temp.next.next;
    }

    if (temp) {
        arr.push(temp.val);
    }

    // Collect even-positioned nodes
    temp = head.next;

    while (temp && temp.next) {
        arr.push(temp.val);
        temp = temp.next.next;
    }

    if (temp) {
        arr.push(temp.val);
    }

    // Replace node values
    temp = head;
    let i = 0;

    while (temp) {
        temp.val = arr[i];
        temp = temp.next;
        i++;
    }

    return head;
};