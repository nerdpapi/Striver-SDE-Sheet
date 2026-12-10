"""
*
* Problem: Delete Head of Linked List
* Approach: Optimal - Head Reference Update
*
* Time Complexity: O(1)
* Space Complexity: O(1)
*
"""

class Solution:
    def deleteHead(self, head):
        if not head:
            return head

        return head.next