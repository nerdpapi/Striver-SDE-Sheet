"""
Problem: Segregate Evens and Odds in a Linked List
Approach: Brute Force - Array Based Segregation
Time: O(n)
Space: O(n)
"""

class Solution:
    def divide(self, head):
        if not head:
            return head

        arr = []
        temp = head

        while temp:
            if temp.data % 2 == 0:
                arr.append(temp.data)

            temp = temp.next

        temp = head

        while temp:
            if temp.data % 2 == 1:
                arr.append(temp.data)

            temp = temp.next

        i = 0
        temp = head

        while temp:
            temp.data = arr[i]
            temp = temp.next
            i += 1

        return head