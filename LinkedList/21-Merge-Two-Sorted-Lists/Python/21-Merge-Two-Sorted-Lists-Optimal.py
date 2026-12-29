"""
Problem: 19. Remove Nth Node From End of List
Approach: Optimal - Fast and Slow Pointers
Time: O(n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def removeNthFromEnd(self, head: ListNode | None, n: int) -> ListNode | None:
        fast = head

        for i in range(n):
            fast = fast.next

        if not fast:
            return head.next

        slow = head

        while fast.next:
            slow = slow.next
            fast = fast.next

        slow.next = slow.next.next

        return head