"""
Problem: Length of Linked List
Approach: Optimal - Iterative Traversal
Time: O(n)
Space: O(1)
"""

class Solution:
    def getCount(self, head):
        cnt = 0
        temp = head

        while temp:
            temp = temp.next
            cnt += 1

        return cnt