"""
Problem: Add 1 to a Linked List Number
Approach: Optimal - Reverse and Carry Propagation
Time: O(n)
Space: O(1)
"""
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None

class Solution:
    def addOne(self, head):

        def reverse(head):
            curr = head
            prev = None

            while curr:
                newNode = curr.next
                curr.next = prev
                prev = curr
                curr = newNode

            return prev

        head = reverse(head)

        carry = 1
        temp = head
        prev = None

        while temp:
            total = temp.data + carry

            temp.data = total % 10
            carry = total // 10

            prev = temp
            temp = temp.next

        if carry:
            prev.next = Node(carry)

        head = reverse(head)

        return head