"""
Problem: Linked List Insertion At Beginning
Approach: Optimal - Head Pointer Manipulation
Time: O(1)
Space: O(1)
"""
class Node:
    def __init__(self, x):
        self.data = x
        self.next = None
class Solution:
    def insertAtFront(self, head, x):
        temp = Node(x)
        temp.next = head
        head = temp
        return head