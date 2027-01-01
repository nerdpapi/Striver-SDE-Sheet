"""
Problem: 23. Merge k Sorted Lists
Approach: Better - Sequential Merging
Time: O(k + N * k)
Space: O(1)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution:
    def mergeKLists(self, lists: list[ListNode | None]) -> ListNode | None:
        if not lists:
            return None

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

        head = lists[0]

        for i in range(1, len(lists)):
            head = merge(head, lists[i])

        return head