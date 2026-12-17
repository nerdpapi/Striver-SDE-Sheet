"""
Problem: 328. Odd Even Linked List
Approach: Optimal - In-place Odd Even Pointer Manipulation
Time: O(n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next    
class Solution:
    def oddEvenList(self, head: ListNode | None) -> ListNode | None:
        if not head:
            return head

        odd = head
        even = head.next
        evenHead = head.next

        while even and even.next:
            odd.next = odd.next.next
            even.next = even.next.next

            odd = odd.next
            even = even.next

        odd.next = evenHead

        return head