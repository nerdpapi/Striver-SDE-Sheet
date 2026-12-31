"""
Problem: Flatten Linked List
Approach: Recursive Merging and Pointer Manipulation
Time: O(N * k) worst case
Space: O(k) - Recursion Stack
"""
class Node:
    def __init__(self, data):
        self.data = data
        self.next = None
        self.bottom = None

class Solution:
    def flatten(self, head):

        def merge(list1, list2):
            dummy = Node(-1)
            temp = dummy

            t1 = list1
            t2 = list2

            while t1 and t2:
                if t1.data <= t2.data:
                    temp.bottom = t1
                    t1 = t1.bottom
                else:
                    temp.bottom = t2
                    t2 = t2.bottom

                temp = temp.bottom
                temp.next = None

            if t1:
                temp.bottom = t1
            else:
                temp.bottom = t2

            return dummy.bottom

        if not head or not head.next:
            return head

        merged = self.flatten(head.next)

        head.next = None

        return merge(head, merged)