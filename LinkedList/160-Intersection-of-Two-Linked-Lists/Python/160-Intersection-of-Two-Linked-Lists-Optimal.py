"""
Problem: 206. Reverse Linked List
Approach: Optimal - Recursive Backtracking
Time: O(n)
Space: O(n) - Recursion Stack
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def reverseList(self, head: ListNode | None) -> ListNode | None:
        if not head or not head.next:
            return head

        newHead = self.reverseList(head.next)

        front = head.next
        front.next = head
        head.next = None

        return newHead