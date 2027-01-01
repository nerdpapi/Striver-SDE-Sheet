/*
Problem: 23. Merge k Sorted Lists
Approach: Optimal - Min Heap (Priority Queue)
Time: O(k + N log k) for k >= 2
Space: O(k)
*/

var mergeKLists = function(lists) {
    let minheap = new MinPriorityQueue(node => node.val);

    for (let i = 0; i < lists.length; i++) {
        if (lists[i]) {
            minheap.enqueue(lists[i]);
        }
    }

    let dummy = new ListNode(-1);
    let temp = dummy;

    while (!minheap.isEmpty()) {
        let node = minheap.dequeue();

        temp.next = node;
        temp = node;

        if (node.next) {
            minheap.enqueue(node.next);
        }
    }

    return dummy.next;
};