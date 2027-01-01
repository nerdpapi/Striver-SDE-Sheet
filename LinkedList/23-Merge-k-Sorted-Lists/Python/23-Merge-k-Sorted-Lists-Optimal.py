"""
Problem: 160. Intersection of Two Linked Lists
Approach: Optimal - Length Difference and Pointer Alignment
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

        n1 = 0
        n2 = 0

        while t1:
            n1 += 1
            t1 = t1.next

        while t2:
            n2 += 1
            t2 = t2.next

        def intPoint(t1, t2, d):
            while d:
                d -= 1
                t2 = t2.next

            while t1 != t2:
                t1 = t1.next
                t2 = t2.next

            return t1

        if n1 < n2:
            return intPoint(headA, headB, n2 - n1)
        else:
            return intPoint(headB, headA, n1 - n2)