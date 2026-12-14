"""
Problem: Insert After Given Value in Doubly Linked List
Approach: Optimal - Traversal and Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.prev = None

class Solution:
    def insertAfterValue(self, head, val, x):
        if not head:
            return head

        newNode = Node(x)
        temp = head

        while temp:
            if temp.data == val:
                newNode.next = temp.next
                newNode.prev = temp

                if temp.next:
                    temp.next.prev = newNode

                temp.next = newNode
                break

            temp = temp.next

        return head