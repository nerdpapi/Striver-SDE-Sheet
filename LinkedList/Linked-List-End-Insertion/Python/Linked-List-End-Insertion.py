"""
Problem: Linked List End Insertion
Approach: Iterative Traversal
Time: O(n)
Space: O(1)
"""

class Node:
    def __init__(self, x):
        self.data = x
        self.next = None

class Solution:
    def insertAtEnd(self, head, x):
        newNode = Node(x)
        temp = head

        if not head:
            return newNode

        while temp.next:
            temp = temp.next

        temp.next = newNode

        return head