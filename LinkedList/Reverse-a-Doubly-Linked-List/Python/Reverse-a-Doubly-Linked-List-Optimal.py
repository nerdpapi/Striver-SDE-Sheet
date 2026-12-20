"""
Problem: Reverse a Doubly Linked List
Approach: Optimal - In-place Pointer Reversal
Time: O(n)
Space: O(1)
"""

class Solution:
    def reverse(self, head):
        if not head or not head.next:
            return head

        curr = head
        prev = None

        while curr:
            nextNode = curr.next

            curr.next = prev
            curr.prev = nextNode

            prev = curr
            curr = nextNode

        return prev