"""
Problem: Delete Middle of Linked List
Approach: Brute Force - Two Pass Traversal
Time: O(n)
Space: O(1)
"""

class Solution:
    def deleteMid(self, head):
        if not head or not head.next:
            return None

        temp = head
        n = 0

        while temp:
            n += 1
            temp = temp.next

        temp = head
        result = n // 2

        while temp:
            result -= 1

            if not result:
                temp.next = temp.next.next
                break

            temp = temp.next

        return head