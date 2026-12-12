"""
*
* Problem: Remove K'th in Linked List
* Approach: Optimal - Iterative Traversal + Counter Reset
*
* Time Complexity: O(n)
* Space Complexity: O(1)
*
"""

class Solution:
    def deleteK(self, head, k):
        if not head:
            return head

        if k == 1:
            return None

        temp = head
        prev = None
        cnt = 1

        while temp:
            if cnt == k:
                prev.next = temp.next
                cnt = 0
            else:
                prev = temp

            temp = temp.next
            cnt += 1

        return head