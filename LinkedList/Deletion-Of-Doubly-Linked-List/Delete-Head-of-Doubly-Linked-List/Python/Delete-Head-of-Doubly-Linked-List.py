"""
Problem: Delete Head of Doubly Linked List
Approach: Optimal - Pointer Manipulation
Time: O(1)
Space: O(1)
"""

class Solution:
    def deleteHead(self, head):
        if not head or head.next is None:
            return None

        temp = head
        head = head.next
        head.prev = None
        temp.next = None

        return head