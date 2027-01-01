"""
Problem: 23. Merge k Sorted Lists
Approach: Optimal - Min Heap (Priority Queue)
Time: O(k + N log k) for k >= 2
Space: O(k)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

import heapq

class Solution:
    def mergeKLists(self, lists: list[ListNode | None]) -> ListNode | None:

        minheap = []

        for i in range(len(lists)):
            if lists[i]:
                heapq.heappush(minheap, (lists[i].val, i, lists[i]))

        dummy = ListNode(-1)
        temp = dummy

        while minheap:
            v, i, node = heapq.heappop(minheap)

            temp.next = node
            temp = node

            if node.next:
                heapq.heappush(minheap, (node.next.val, i, node.next))

        return dummy.next