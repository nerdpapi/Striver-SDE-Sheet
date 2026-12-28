"""
Problem: 82. Remove Duplicates from Sorted List II
Approach: Optimal - Dummy Node and Pointer Manipulation
Time: O(n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def deleteDuplicates(self, head: ListNode | None) -> ListNode | None:
        dummy = ListNode(0)
        dummy.next = head

        temp = head
        prev = dummy

        while temp and temp.next:
            if temp.val == temp.next.val:
                while temp.next and temp.val == temp.next.val:
                    temp = temp.next

                prev.next = temp.next

            else:
                prev = temp

            temp = temp.next

        return dummy.next