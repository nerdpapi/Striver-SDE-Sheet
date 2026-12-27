"""
Problem: Delete All Occurrences in DLL
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def deleteAllOccurOfX(self, head, x):
        temp = head

        while temp:
            if temp.data == x:
                if temp == head:
                    head = head.next

                prev = temp.prev
                front = temp.next

                if prev:
                    prev.next = front

                if front:
                    front.prev = prev

                temp = front

            else:
                temp = temp.next

        return head