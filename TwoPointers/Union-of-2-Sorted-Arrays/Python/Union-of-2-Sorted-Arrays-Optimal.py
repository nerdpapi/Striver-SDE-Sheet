"""
Problem: Union of 2 Sorted Arrays
Approach: Optimal - Two Pointer Approach
Time: O(m + n)
Space: O(1) auxiliary, O(k) output
"""

class Solution:
    def findUnion(self, a, b):
        m = len(a)
        n = len(b)

        i = 0
        j = 0

        union = []

        while i < m and j < n:
            if a[i] <= b[j]:
                if len(union) == 0 or union[len(union) - 1] != a[i]:
                    union.append(a[i])

                i += 1

            else:
                if len(union) == 0 or union[len(union) - 1] != b[j]:
                    union.append(b[j])

                j += 1

        # Remaining elements of a
        while i < m:
            if len(union) == 0 or union[len(union) - 1] != a[i]:
                union.append(a[i])

            i += 1

        # Remaining elements of b
        while j < n:
            if len(union) == 0 or union[len(union) - 1] != b[j]:
                union.append(b[j])

            j += 1

        return union