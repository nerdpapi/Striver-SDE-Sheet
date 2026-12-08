
"""
*
* Problem: Array to Linked List
* Approach: Optimal - Iterative Node Creation
*
* Time Complexity: O(n)
* Space Complexity: O(n) including output
* Auxiliary Space Complexity: O(1)
*
"""

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class Solution:
    def arrayToList(self, arr: list[int]) -> 'Node':
        head = Node(arr[0])
        mover = head

        for i in range(1, len(arr)):
            temp = Node(arr[i])
            mover.next = temp
            mover = mover.next

        return head
