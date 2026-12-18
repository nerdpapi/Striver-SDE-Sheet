/*
Problem: Segregate Evens and Odds in a Linked List
Approach: Brute Force - Array Based Segregation
Time: O(n)
Space: O(n)
*/

class Solution {
    divide(head) {
        if (!head) return head;

        let arr = [];
        let temp = head;

        while (temp) {
            if (temp.data % 2 === 0) {
                arr.push(temp.data);
            }

            temp = temp.next;
        }

        temp = head;

        while (temp) {
            if (temp.data % 2 !== 0) {
                arr.push(temp.data);
            }

            temp = temp.next;
        }

        let i = 0;
        temp = head;

        while (temp) {
            temp.data = arr[i];
            temp = temp.next;
            i++;
        }

        return head;
    }
}