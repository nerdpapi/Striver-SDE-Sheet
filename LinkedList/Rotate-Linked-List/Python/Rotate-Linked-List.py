"""
Problem: Rotate Linked List
Approach: Brute Force - Repeated Left Rotation
Time: O(n + k)
Space: O(1)
"""

class Solution:
    def rotate(self, head, k):
        if not head or not head.next or not k:
            return head

        tail = head

        while tail.next:
            tail = tail.next

        for _ in range(k):
            temp = head
            head = head.next

            temp.next = None
            tail.next = temp
            tail = temp

        return head