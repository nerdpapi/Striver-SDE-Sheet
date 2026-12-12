"""
Problem: 203. Remove Linked List Elements
Approach: Optimal - Iterative Deletion Using Pointers
Time: O(n)
Space: O(1)
"""

class Solution:
    def removeElements(
        self, head: ListNode | None, val: int
    ) -> ListNode | None:

        if not head:
            return None

        while head and head.val == val:
            head = head.next

        temp = head
        prev = None

        while temp:
            if temp.val == val:
                prev.next = prev.next.next
            else:
                prev = temp

            temp = temp.next

        return head