"""
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Brute Force - Nested Traversal
Time: O(n^2)
Space: O(1) excluding output
"""

class Solution:
    def givenSumPairs(self, head, target):
        temp1 = head
        result = []

        while temp1:
            temp2 = temp1.next

            while temp2 and temp1.data + temp2.data <= target:
                if temp1.data + temp2.data == target:
                    result.append([temp1.data, temp2.data])

                temp2 = temp2.next

            temp1 = temp1.next

        return result