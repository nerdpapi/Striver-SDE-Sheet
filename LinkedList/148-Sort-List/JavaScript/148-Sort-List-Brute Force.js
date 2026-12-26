/*
Problem: 148. Sort List
Approach: Brute Force - Array and Sorting
Time: O(N log N)
Space: O(N)
*/

var sortList = function(head) {
    let temp = head;
    let arr = [];

    while (temp) {
        arr.push(temp.val);
        temp = temp.next;
    }

    arr.sort((a, b) => a - b);

    temp = head;
    let i = 0;

    while (temp) {
        temp.val = arr[i];
        temp = temp.next;
        i++;
    }

    return head;
};