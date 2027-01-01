"""
Problem: 23. Merge k Sorted Lists
Approach: Brute Force - Array and Sorting
Time: O(k + N log N)
Space: O(N)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def mergeKLists(self, lists: list[ListNode | None]) -> ListNode | None:
        arr = []

        for i in range(len(lists)):
            temp = lists[i]

            while temp:
                arr.append(temp.val)
                temp = temp.next

        arr.sort()

        if not arr:
            return None

        head = ListNode(arr[0])
        mover = head

        for i in range(1, len(arr)):
            nextNode = ListNode(arr[i])
            mover.next = nextNode
            mover = nextNode

        return head