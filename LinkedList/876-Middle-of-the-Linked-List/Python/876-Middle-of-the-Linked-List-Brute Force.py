"""
Problem: 876. Middle of the Linked List
Approach: Brute Force - Two Pass Traversal
Time: O(n)
Space: O(1)
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def middleNode(self, head: ListNode | None) -> ListNode | None:
        temp = head
        count = 0

        while temp:
            count += 1
            temp = temp.next

        temp = head
        middleNode = count // 2

        while middleNode:
            middleNode -= 1
            temp = temp.next

        return temp