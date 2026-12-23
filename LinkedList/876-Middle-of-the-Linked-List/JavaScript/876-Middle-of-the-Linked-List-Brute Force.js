/*
Problem: 876. Middle of the Linked List
Approach: Brute Force - Two Pass Traversal
Time: O(n)
Space: O(1)
*/

var middleNode = function(head) {
    let temp = head;
    let count = 0;

    while (temp) {
        count++;
        temp = temp.next;
    }

    temp = head;
    let middleNode = Math.floor(count / 2);

    while (middleNode) {
        middleNode--;
        temp = temp.next;
    }

    return temp;
};