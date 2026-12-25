"""
Problem: Delete Middle of Linked List
Approach: Optimal - Fast and Slow Pointers
Time: O(n)
Space: O(1)
"""

class Solution:
    def deleteMid(self, head):
        if not head or not head.next:
            return None

        slow = head
        fast = head.next.next

        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

        slow.next = slow.next.next

        return head