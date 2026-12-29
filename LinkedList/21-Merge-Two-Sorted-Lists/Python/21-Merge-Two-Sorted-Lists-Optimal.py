"""
Problem: 21. Merge Two Sorted Lists
Approach: Optimal - Two Pointers and Dummy Node
Time: O(n + m)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next
class Solution:
    def mergeTwoLists(self, list1: ListNode | None,
                      list2: ListNode | None) -> ListNode | None:
        t1 = list1
        t2 = list2

        dummy = ListNode(-1)
        temp = dummy

        while t1 and t2:
            if t1.val <= t2.val:
                temp.next = t1
                t1 = t1.next
            else:
                temp.next = t2
                t2 = t2.next

            temp = temp.next

        if t1:
            temp.next = t1
        else:
            temp.next = t2

        return dummy.next