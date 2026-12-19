"""
Problem: Union of 2 Sorted Arrays
Approach: Brute Force - Set and Sorting
Time: O(m + n + k log k)
Space: O(k)
"""

class Solution:
    def findUnion(self, a, b):
        set1 = set()

        for i in range(len(a)):
            set1.add(a[i])

        for i in range(len(b)):
            set1.add(b[i])

        return sorted(set1)