/*
Problem: 23. Merge k Sorted Lists
Approach: Brute Force - Array and Sorting
Time: O(k + N log N)
Space: O(N)
*/

var mergeKLists = function(lists) {
    let arr = [];

    for (let i = 0; i < lists.length; i++) {
        let temp = lists[i];

        while (temp) {
            arr.push(temp.val);
            temp = temp.next;
        }
    }

    arr.sort((a, b) => a - b);

    if (arr.length === 0) {
        return null;
    }

    let head = new ListNode(arr[0]);
    let mover = head;

    for (let i = 1; i < arr.length; i++) {
        let nextNode = new ListNode(arr[i]);
        mover.next = nextNode;
        mover = nextNode;
    }

    return head;
};