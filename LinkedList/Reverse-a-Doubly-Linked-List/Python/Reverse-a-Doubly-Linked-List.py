"""
Problem: Reverse a Doubly Linked List
Approach: Brute Force - Stack Based Reversal
Time: O(n)
Space: O(n)
"""

class Solution:
    def reverse(self, head):
        stack = []
        temp = head

        while temp:
            stack.append(temp.data)
            temp = temp.next

        temp = head

        while temp:
            temp.data = stack.pop()
            temp = temp.next

        return head