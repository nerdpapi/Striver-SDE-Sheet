"""
Problem: 160. Intersection of Two Linked Lists
Approach: Better - Hashing Using Set
Time: O(m + n)
Space: O(m)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def getIntersectionNode(self, headA: ListNode, headB: ListNode):
        empty_set = set()

        temp1 = headA

        while temp1:
            empty_set.add(temp1)
            temp1 = temp1.next

        temp2 = headB

        while temp2:
            if temp2 in empty_set:
                return temp2

            temp2 = temp2.next

        return None