/*
Problem: 21. Merge Two Sorted Lists
Approach: Brute Force - Array and Sorting
Time: O((n + m) log(n + m))
Space: O(n + m)
*/

var mergeTwoLists = function(list1, list2) {
    let arr = [];

    let temp1 = list1;
    while (temp1) {
        arr.push(temp1.val);
        temp1 = temp1.next;
    }

    let temp2 = list2;
    while (temp2) {
        arr.push(temp2.val);
        temp2 = temp2.next;
    }

    arr.sort((a, b) => a - b);

    function convert(arr) {
        if (arr.length === 0) {
            return null;
        }

        let head = new ListNode(arr[0]);
        let mover = head;

        for (let i = 1; i < arr.length; i++) {
            mover.next = new ListNode(arr[i]);
            mover = mover.next;
        }

        return head;
    }

    let head = convert(arr);
    return head;
};