"""
Problem: Pair Sum in Sorted Doubly Linked List
Approach: Better - Hashing Using Set
Time: O(n) average
Space: O(n) excluding output
"""

class Solution:
    def givenSumPairs(self, head, target):
        if not head:
            return []

        temp = head

        while temp.next:
            temp = temp.next

        seen = set()
        result = []

        while temp:
            complement = target - temp.data

            if complement in seen:
                result.append([temp.data, complement])

            seen.add(temp.data)
            temp = temp.prev

        result.reverse()

        return result