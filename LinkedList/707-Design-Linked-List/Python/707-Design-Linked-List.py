"""
Problem: 707. Design Linked List
Approach: Singly Linked List - Head Pointer
Time: O(n) worst case per operation
Space: O(n) total, O(1) auxiliary
"""

class Node:
    def __init__(self, data):
        self.data = data
        self.next = None


class MyLinkedList:

    def __init__(self):
        self.head = None

    def get(self, index: int) -> int:
        if index < 0:
            return -1

        temp = self.head
        cnt = 0

        while temp:
            if cnt == index:
                return temp.data

            temp = temp.next
            cnt += 1

        return -1

    def addAtHead(self, val: int) -> None:
        temp = Node(val)
        temp.next = self.head
        self.head = temp

    def addAtTail(self, val: int) -> None:
        newNode = Node(val)

        if not self.head:
            self.head = newNode
            return

        temp = self.head

        while temp.next:
            temp = temp.next

        temp.next = newNode

    def addAtIndex(self, index: int, val: int) -> None:
        if index <= 0:
            self.addAtHead(val)
            return

        temp = self.head
        cnt = 0

        while temp:
            if cnt == index - 1:
                newNode = Node(val)
                newNode.next = temp.next
                temp.next = newNode
                return

            temp = temp.next
            cnt += 1

    def deleteAtIndex(self, index: int) -> None:
        if not self.head or index < 0:
            return

        if index == 0:
            self.head = self.head.next
            return

        temp = self.head
        prev = None
        cnt = 0

        while temp:
            if cnt == index:
                prev.next = prev.next.next
                break

            prev = temp
            temp = temp.next
            cnt += 1