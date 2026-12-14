"""
Problem: Insert Before Tail of Doubly Linked List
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
    def insertBeforeTail(self, head, val):
        newNode = Node(val)

        if not head:
            return newNode

        if not head.next:
            newNode.next = head
            head.prev = newNode
            return newNode

        temp = head

        while temp.next:
            temp = temp.next

        newNode.next = temp
        newNode.prev = temp.prev

        temp.prev.next = newNode
        temp.prev = newNode

        return head