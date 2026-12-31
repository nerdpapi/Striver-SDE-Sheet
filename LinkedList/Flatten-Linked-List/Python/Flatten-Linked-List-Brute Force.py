"""
Problem: Flatten Linked List
Approach: Brute Force - Array and Sorting
Time: O(N log N)
Space: O(N)
"""
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.bottom = None

class Solution:
    def flatten(self, head):
        if not head:
            return None

        temp = head
        arr = []

        while temp:
            arr.append(temp.data)

            t2 = temp.bottom

            while t2:
                arr.append(t2.data)
                t2 = t2.bottom

            temp = temp.next

        arr.sort()

        newHead = Node(arr[0])
        mover = newHead

        for i in range(1, len(arr)):
            nextNode = Node(arr[i])
            mover.bottom = nextNode
            mover = mover.bottom

        return newHead