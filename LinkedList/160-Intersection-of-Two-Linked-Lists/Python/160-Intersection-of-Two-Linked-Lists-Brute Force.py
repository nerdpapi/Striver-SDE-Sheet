"""
Problem: 160. Intersection of Two Linked Lists
Approach: Brute Force - Nested Traversal
Time: O(m * n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode):
        t1 = headA

        while t1:
            t2 = headB

            while t2:
                if t1 == t2:
                    return t1

                t2 = t2.next

            t1 = t1.next

        return None