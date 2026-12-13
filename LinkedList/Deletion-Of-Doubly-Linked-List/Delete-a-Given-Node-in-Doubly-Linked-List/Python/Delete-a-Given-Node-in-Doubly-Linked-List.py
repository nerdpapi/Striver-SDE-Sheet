"""
Problem: Delete a Given Node in Doubly Linked List
Approach: Two Pointer Traversal
Time: O(n)
Space: O(1)
"""

class Solution:
    def deleteNode(self, head, val):
        if not head:
            return head

        if head.val == val:
            head = head.next

            if head:
                head.prev = None

            return head

        temp = head
        prev = None

        while temp:
            if temp.val == val:
                prev.next = temp.next

                if temp.next:
                    temp.next.prev = prev

                temp.next = None
                temp.prev = None
                break

            prev = temp
            temp = temp.next

        return head