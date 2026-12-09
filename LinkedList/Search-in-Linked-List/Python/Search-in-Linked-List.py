"""
Problem: Search in Linked List
Approach: Optimal - Linear Search
Time: O(n)
Space: O(1)
"""

class Solution:
    def searchKey(self, head, key):
        temp = head

        while temp:
            if temp.data == key:
                return True

            temp = temp.next

        return False