"""
Problem: 83. Remove Duplicates from Sorted List
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def deleteDuplicates(self, head: ListNode | None) -> ListNode | None:
        temp = head

        while temp and temp.next:
            while temp.next and temp.val == temp.next.val:
                temp.next = temp.next.next

            temp = temp.next

        return head