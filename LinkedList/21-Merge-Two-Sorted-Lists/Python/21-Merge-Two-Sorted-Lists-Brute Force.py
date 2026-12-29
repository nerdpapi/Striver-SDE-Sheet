"""
Problem: 21. Merge Two Sorted Lists
Approach: Brute Force - Array and Sorting
Time: O((n + m) log(n + m))
Space: O(n + m)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def mergeTwoLists(self, list1: ListNode | None,
                      list2: ListNode | None) -> ListNode | None:
        arr = []

        temp1 = list1
        while temp1:
            arr.append(temp1.val)
            temp1 = temp1.next

        temp2 = list2
        while temp2:
            arr.append(temp2.val)
            temp2 = temp2.next

        arr.sort()

        def convert(arr):
            if not arr:
                return None

            head = ListNode(arr[0])
            mover = head

            for i in range(1, len(arr)):
                mover.next = ListNode(arr[i])
                mover = mover.next

            return head

        head = convert(arr)
        return head