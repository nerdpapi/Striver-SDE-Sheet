"""
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Brute Force - Array and Sorting
Time: O(n log n)
Space: O(n)
"""

class Solution:
    def segregate(self, head):
        if not head:
            return head

        arr = []
        temp = head

        # Store node values in an array
        while temp:
            arr.append(temp.data)
            temp = temp.next

        # Sort the array
        arr.sort()

        # Overwrite node values
        temp = head
        i = 0

        while temp:
            temp.data = arr[i]
            temp = temp.next
            i += 1

        return head