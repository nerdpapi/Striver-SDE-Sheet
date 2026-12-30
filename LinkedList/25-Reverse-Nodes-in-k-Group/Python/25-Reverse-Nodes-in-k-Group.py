"""
Problem: 25. Reverse Nodes in k-Group
Approach: Optimal - Group Reversal and Pointer Manipulation
Time: O(n)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def reverseKGroup(self, head: ListNode | None, k: int) -> ListNode | None:

        def reverse(head):
            curr = head
            prev = None

            while curr:
                nextNode = curr.next
                curr.next = prev
                prev = curr
                curr = nextNode

            return prev

        def findKth(head, k):
            cnt = 0
            temp = head

            while temp:
                cnt += 1

                if cnt == k:
                    return temp

                temp = temp.next

            return None

        temp = head
        prevNode = None

        while temp:
            kthNode = findKth(temp, k)

            if not kthNode:
                if prevNode:
                    prevNode.next = temp
                break

            nextNode = kthNode.next
            kthNode.next = None

            reverse(temp)

            if temp == head:
                head = kthNode
            else:
                prevNode.next = kthNode

            prevNode = temp
            temp = nextNode

        return head