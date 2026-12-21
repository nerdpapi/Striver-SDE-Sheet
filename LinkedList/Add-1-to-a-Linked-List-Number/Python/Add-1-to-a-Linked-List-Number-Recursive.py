"""
Problem: Add 1 to a Linked List Number
Approach: Recursive - Carry Propagation
Time: O(n)
Space: O(n) - Recursion Stack
"""

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class Solution:
    def addOne(self, head):

        def helper(temp):
            if not temp:
                return 1

            carry = helper(temp.next)

            total = temp.data + carry

            temp.data = total % 10
            carry = total // 10

            return carry

        carry = helper(head)

        if carry:
            newHead = Node(carry)
            newHead.next = head

            return newHead

        return head