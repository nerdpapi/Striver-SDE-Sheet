"""
Problem: Doubly Linked List from an Array
Approach: Optimal - Iterative Node Creation
Time: O(n)
Space: O(n) for nodes, O(1) auxiliary
"""
class Node:
    def __init__(self, d):
        self.data = d
        self.prev = None
        self.next = None
        
class Solution:
    def createDLL(self, arr):
        if not arr:
            return None

        n = len(arr)
        head = Node(arr[0])
        mover = head

        for i in range(1, n):
            temp = Node(arr[i])
            mover.next = temp
            temp.prev = mover
            mover = temp

        return head