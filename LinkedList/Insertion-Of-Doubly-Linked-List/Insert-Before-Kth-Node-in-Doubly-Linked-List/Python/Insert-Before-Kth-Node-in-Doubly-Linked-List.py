"""
Problem: Insert Before Kth Node in Doubly Linked List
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
    def insertBeforeKth(self, head, k, val):
        newNode = Node(val)

        if k == 1:
            newNode.next = head

            if head:
                head.prev = newNode

            return newNode

        temp = head
        cnt = 1

        while temp:
            if cnt == k:
                newNode.next = temp
                newNode.prev = temp.prev

                temp.prev.next = newNode
                temp.prev = newNode

                break

            temp = temp.next
            cnt += 1

        return head