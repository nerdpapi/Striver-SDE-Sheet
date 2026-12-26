"""
Problem: 148. Sort List
Approach: Brute Force - Array and Sorting
Time: O(N log N)
Space: O(N)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def sortList(self, head: ListNode | None) -> ListNode | None:
        temp = head
        arr = []

        while temp:
            arr.append(temp.val)
            temp = temp.next

        arr.sort()

        temp = head
        i = 0

        while temp:
            temp.val = arr[i]
            temp = temp.next
            i += 1

        return head