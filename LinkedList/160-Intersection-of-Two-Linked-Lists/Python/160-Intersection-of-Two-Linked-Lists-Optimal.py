"""
Problem: 160. Intersection of Two Linked Lists
Approach: Optimal - Two Pointer Head Switching
Time: O(m + n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode):
        t1 = headA
        t2 = headB

        while t1 != t2:
            if t1:
                t1 = t1.next
            else:
                t1 = headB

            if t2:
                t2 = t2.next
            else:
                t2 = headA

        return t1