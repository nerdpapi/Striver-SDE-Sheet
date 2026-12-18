"""
Problem: Sort a Linked List of 0s, 1s and 2s
Approach: Optimal - In-place Pointer Manipulation
Time: O(n)
Space: O(1)
"""

class Solution:
    def segregate(self, head):
        if not head:
            return head

        zeroHead = None
        oneHead = None
        twoHead = None

        zero = None
        one = None
        two = None

        temp = head

        while temp:
            if temp.data == 0:
                if not zeroHead:
                    zeroHead = temp
                    zero = temp
                else:
                    zero.next = temp
                    zero = temp

            elif temp.data == 1:
                if not oneHead:
                    oneHead = temp
                    one = temp
                else:
                    one.next = temp
                    one = temp

            else:
                if not twoHead:
                    twoHead = temp
                    two = temp
                else:
                    two.next = temp
                    two = temp

            temp = temp.next

        if two:
            two.next = None

        if not zero:
            if not one:
                return twoHead

            one.next = twoHead
            return oneHead

        if not one:
            zero.next = twoHead
            return zeroHead

        if not two:
            zero.next = oneHead
            one.next = None
            return zeroHead

        zero.next = oneHead
        one.next = twoHead

        return zeroHead