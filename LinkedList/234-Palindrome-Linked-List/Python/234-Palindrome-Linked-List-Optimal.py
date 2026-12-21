"""
Problem: 234. Palindrome Linked List
Approach: Optimal - Fast Slow Pointers and Reversal
Time: O(n)
Space: O(1)
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def isPalindrome(self, head: ListNode | None) -> bool:
        if not head or not head.next:
            return True

        def reverse(head):
            curr = head
            prev = None

            while curr:
                newNode = curr.next
                curr.next = prev
                prev = curr
                curr = newNode

            return prev

        fast = head
        slow = head

        while fast.next and fast.next.next:
            slow = slow.next
            fast = fast.next.next

        newHead = reverse(slow.next)

        first = head
        second = newHead

        while second:
            if first.val != second.val:
                reverse(newHead)
                return False

            first = first.next
            second = second.next

        reverse(newHead)

        return True