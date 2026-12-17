"""
Problem: Segregate Evens and Odds in a Linked List
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def divide(self, head):
        if not head:
            return head

        even = None
        odd = None
        evenHead = None
        oddHead = None

        temp = head

        while temp:
            if temp.data % 2 == 0:
                if not evenHead:
                    evenHead = temp
                    even = temp
                else:
                    even.next = temp
                    even = temp
            else:
                if not oddHead:
                    oddHead = temp
                    odd = temp
                else:
                    odd.next = temp
                    odd = temp

            temp = temp.next

        if not evenHead:
            return oddHead

        if odd:
            odd.next = None

        even.next = oddHead

        return evenHead