"""
Problem: Delete at Position in a Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def delPos(self, head, k):
        if not head or k <= 0:
            return head

        if k == 1:
            head = head.next

            if head:
                head.prev = None

            return head

        temp = head
        prev = None
        cnt = 1

        while temp:
            if cnt == k:
                prev.next = temp.next

                if temp.next:
                    temp.next.prev = prev

                temp.next = None
                temp.prev = None
                break

            prev = temp
            temp = temp.next
            cnt += 1

        return head