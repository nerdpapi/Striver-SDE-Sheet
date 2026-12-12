"""
Problem: Insert in a Singly Linked List
Approach: Iterative Traversal - Single Pointer
Time: O(n)
Space: O(1)
"""
class Node:
    def __init__(self, x):
        self.data = x
        self.next = None
        
class Solution:
    def insertPos(self, head, pos, val):
        newNode = Node(val)

        if not head:
            if pos == 1:
                return newNode
            else:
                return None

        if pos == 1:
            temp = newNode
            temp.next = head
            return temp

        cnt = 1
        temp = head

        while temp:
            if cnt == pos - 1:
                newNode.next = temp.next
                temp.next = newNode
                break

            temp = temp.next
            cnt += 1

        return head