"""
Problem: 206. Reverse Linked List
Approach: Optimal - Iterative Pointer Reversal
Time: O(n)
Space: O(1)
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def reverseList(self, head: ListNode | None) -> ListNode | None:
        curr = head
        prev = None

        while curr:
            nextNode = curr.next

            curr.next = prev

            prev = curr
            curr = nextNode

        return prev