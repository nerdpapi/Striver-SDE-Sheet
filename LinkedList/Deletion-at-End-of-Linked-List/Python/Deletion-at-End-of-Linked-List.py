"""
*
* Problem: Deletion at End of Linked List
* Approach: Optimal - Iterative Traversal + Reference Update
*
* Time Complexity: O(n)
* Space Complexity: O(1)
*
"""

class Solution:
    def removeLastNode(self, head):
        if not head or not head.next:
            return None

        temp = head

        while temp.next.next != None:
            temp = temp.next

        temp.next = None

        return head
"Alternative solution using prev pointer"

class Solution:
    def removeLastNode(self, head):
        if not head or not head.next:
            return None

        temp = head
        prev = None

        while temp.next:
            prev = temp
            temp = temp.next

        prev.next = None

        return head