"""
Problem: Cycle Length in Linked List
Approach: Brute Force - Hashing Using Dictionary
Time: O(n) average
Space: O(n)
"""

class Solution:
    def lengthOfLoop(self, head):
        seen = {}
        temp = head
        cnt = 0

        while temp:
            cnt += 1

            if temp in seen:
                return cnt - seen[temp]

            seen[temp] = cnt
            temp = temp.next

        return 0