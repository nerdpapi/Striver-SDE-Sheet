"""
Problem: 328. Odd Even Linked List
Approach: Brute Force - Array Based Segregation
Time: O(n)
Space: O(n)
"""
class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next    
class Solution:
    def oddEvenList(self, head: ListNode | None) -> ListNode | None:
        if not head:
            return head

        arr = []
        temp = head

        # Collect odd-positioned nodes
        while temp and temp.next:
            arr.append(temp.val)
            temp = temp.next.next

        if temp:
            arr.append(temp.val)

        # Collect even-positioned nodes
        temp = head.next

        while temp and temp.next:
            arr.append(temp.val)
            temp = temp.next.next

        if temp:
            arr.append(temp.val)

        # Replace node values
        temp = head
        i = 0

        while temp:
            temp.val = arr[i]
            temp = temp.next
            i += 1

        return head