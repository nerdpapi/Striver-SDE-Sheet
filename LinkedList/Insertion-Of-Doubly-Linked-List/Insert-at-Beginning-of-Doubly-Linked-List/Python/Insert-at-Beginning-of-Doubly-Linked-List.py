"""
Problem: Insert at Beginning of Doubly Linked List
Approach: Optimal - Direct Pointer Manipulation
Time: O(1)
Space: O(1)
"""
class Node:
	def __init__(self, data):
		self.data = data
		self.next = None
		self.prev = None
        
class Solution:
    def insertAtFront(self, head, val):
        newHead = Node(val, head, None)

        if head:
            head.prev = newHead

        return newHead