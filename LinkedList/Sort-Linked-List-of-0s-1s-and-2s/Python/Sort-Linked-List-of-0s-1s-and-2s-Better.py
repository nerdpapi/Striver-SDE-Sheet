"""
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Better - Counting and Overwriting
Time: O(n)
Space: O(1)
"""

class Solution:
    def segregate(self, head):
        if not head:
            return head

        cnt0 = 0
        cnt1 = 0
        cnt2 = 0

        temp = head

        while temp:
            if temp.data == 0:
                cnt0 += 1
            elif temp.data == 1:
                cnt1 += 1
            else:
                cnt2 += 1

            temp = temp.next

        temp = head

        while temp:
            if cnt0:
                temp.data = 0
                cnt0 -= 1
            elif cnt1:
                temp.data = 1
                cnt1 -= 1
            else:
                temp.data = 2
                cnt2 -= 1

            temp = temp.next

        return head