"""
Problem: Add Number Linked Lists
Approach: Optimal - Linked List Reversal and Carry Simulation
Time: O(n + m)
Space: O(1) Auxiliary, O(max(n, m)) Output
"""
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        
class Solution:
    def addTwoLists(self, head1, head2):

        def reverse(head):
            curr = head
            prev = None

            while curr:
                nextNode = curr.next
                curr.next = prev
                prev = curr
                curr = nextNode

            return prev

        t1 = reverse(head1)
        t2 = reverse(head2)

        dummy = Node(0)
        curr = dummy
        carry = 0

        while t1 or t2 or carry:
            total = carry

            if t1:
                total += t1.data
                t1 = t1.next

            if t2:
                total += t2.data
                t2 = t2.next

            digit = total % 10
            carry = total // 10

            newNode = Node(digit)
            curr.next = newNode
            curr = curr.next

        head = reverse(dummy.next)

        while head and head.data == 0 and head.next:
            head = head.next

        return head