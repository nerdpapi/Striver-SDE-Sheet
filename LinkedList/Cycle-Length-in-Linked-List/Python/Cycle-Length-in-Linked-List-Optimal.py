"""
Problem: Cycle Length in Linked List
Approach: Optimal - Floyd's Cycle Detection Algorithm
Time: O(n)
Space: O(1)
"""

class Solution:
    def lengthOfLoop(self, head):
        slow = head
        fast = head

        while fast and fast.next:
            slow = slow.next
            fast = fast.next.next

            if slow == fast:
                cnt = 1
                fast = fast.next

                while fast != slow:
                    cnt += 1
                    fast = fast.next

                return cnt

        return 0