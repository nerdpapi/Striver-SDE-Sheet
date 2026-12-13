"""
Problem: 237. Delete Node in a Linked List
Approach: Optimal - Value Copying and Pointer Manipulation
Time: O(1)
Space: O(1)
"""

class Solution:
    def deleteNode(self, node):
        node.val = node.next.val
        node.next = node.next.next