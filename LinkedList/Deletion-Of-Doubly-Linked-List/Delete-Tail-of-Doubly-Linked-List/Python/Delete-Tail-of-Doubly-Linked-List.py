"""
Problem: Delete Tail of Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def delTail(self, head):
        if not head or not head.next:
            return None

        temp = head

        while temp.next:
            temp = temp.next

        temp.prev.next = None
        temp.prev = None

        return head