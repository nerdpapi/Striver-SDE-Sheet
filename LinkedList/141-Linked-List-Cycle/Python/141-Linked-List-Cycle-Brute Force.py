"""
Problem: 141. Linked List Cycle
Approach: Brute Force - Hashing Using Set
Time: O(n) average
Space: O(n)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def hasCycle(self, head: ListNode | None) -> bool:
        seen = set()
        temp = head

        while temp:
            if temp in seen:
                return True

            seen.add(temp)
            temp = temp.next

        return False