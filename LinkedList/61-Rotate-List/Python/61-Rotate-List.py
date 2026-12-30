"""
Problem: 61. Rotate List
Approach: Optimal - Circular Linked List
Time: O(n)
Space: O(1)
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def rotateRight(self, head: ListNode | None, k: int) -> ListNode | None:
        if not head or not head.next or not k:
            return head

        length = 1
        tail = head

        while tail.next:
            length += 1
            tail = tail.next

        if k % length == 0:
            return head

        k = k % length
        tail.next = head

        def findKth(head, k):
            cnt = 1
            temp = head

            while temp:
                if cnt == k:
                    return temp

                cnt += 1
                temp = temp.next

            return None

        newLastNode = findKth(head, length - k)

        head = newLastNode.next
        newLastNode.next = None

        return head