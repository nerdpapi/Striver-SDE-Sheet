"""
Problem: Insertion Before the Value X
Approach: Iterative Traversal - Single Pointer
Time: O(n)
Space: O(1)
"""
class Node:
    def __init__(self, x):
        self.data = x
        self.next = None
        
class Solution:
    def insertBeforeValue(self, head, x, val):
        if not head:
            return head

        newNode = Node(val)

        if head.data == x:
            newNode.next = head
            return newNode

        temp = head

        while temp.next:
            if temp.next.data == x:
                newNode.next = temp.next
                temp.next = newNode
                break

            temp = temp.next

        return head