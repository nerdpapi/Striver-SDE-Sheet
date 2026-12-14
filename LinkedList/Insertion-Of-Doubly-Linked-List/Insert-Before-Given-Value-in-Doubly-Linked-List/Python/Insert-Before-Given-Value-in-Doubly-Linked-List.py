"""
Problem: Insert Before Given Value in Doubly Linked List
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
    def insertBeforeValue(self, head, val, x):
        if not head:
            return head

        newNode = Node(x)

        if head.data == val:
            newNode.next = head
            head.prev = newNode
            return newNode

        temp = head

        while temp:
            if temp.data == val:
                newNode.next = temp
                newNode.prev = temp.prev

                temp.prev.next = newNode
                temp.prev = newNode

                break

            temp = temp.next

        return head