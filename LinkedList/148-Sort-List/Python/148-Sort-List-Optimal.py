"""
Problem: 148. Sort List
Approach: Optimal - Recursive Merge Sort
Time: O(N log N)
Space: O(log N) - Recursion Stack
"""

class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def sortList(self, head: ListNode | None) -> ListNode | None:
        if not head or not head.next:
            return head

        def findMiddle(head):
            slow = head
            fast = head

            while fast.next and fast.next.next:
                slow = slow.next
                fast = fast.next.next

            return slow

        middle = findMiddle(head)

        left_head = head
        right_head = middle.next

        middle.next = None

        left_head = self.sortList(left_head)
        right_head = self.sortList(right_head)

        def merge(list1, list2):
            t1 = list1
            t2 = list2

            dummy = ListNode(-1)
            temp = dummy

            while t1 and t2:
                if t1.val <= t2.val:
                    temp.next = t1
                    t1 = t1.next
                else:
                    temp.next = t2
                    t2 = t2.next

                temp = temp.next

            if t1:
                temp.next = t1
            else:
                temp.next = t2

            return dummy.next

        return merge(left_head, right_head)