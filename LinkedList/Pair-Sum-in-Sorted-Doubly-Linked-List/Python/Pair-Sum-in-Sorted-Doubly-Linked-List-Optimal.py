"""
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Optimal - Two Pointers
Time: O(n)
Space: O(1) excluding output
"""

class Solution:
    def givenSumPairs(self, head, target):
        if not head:
            return []

        left = head

        def findTail(head):
            if not head:
                return None

            temp = head

            while temp.next:
                temp = temp.next

            return temp

        right = findTail(head)
        result = []

        while left.data < right.data:
            total = left.data + right.data

            if total == target:
                result.append([left.data, right.data])
                left = left.next
                right = right.prev

            elif total > target:
                right = right.prev

            else:
                left = left.next

        return result