"""
Problem: Linked List Traversal
Approach: Optimal - Iterative Traversal
Time: O(n)
Space: O(1) auxiliary, O(n) including output
"""

class Solution:
    def printList(self, head: 'Node') -> list[int]:
        arr = []
        temp = head

        while temp:
            arr.append(temp.data)
            temp = temp.next

        return arr