"""
Problem: Remove Duplicates from a Sorted DLL
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def removeDuplicates(self, headRef):
        temp = headRef

        while temp and temp.next:
            while temp.next and temp.data == temp.next.data:
                temp.next = temp.next.next

                if temp.next:
                    temp.next.prev = temp

            temp = temp.next

        return headRef