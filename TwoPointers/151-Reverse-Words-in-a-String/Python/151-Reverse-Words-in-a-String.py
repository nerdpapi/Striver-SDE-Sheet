"""
Problem: 151. Reverse Words in a String
Approach: Reverse String + Reverse Each Word

Time Complexity: O(n)
Space Complexity: O(n)
"""

class Solution:
    def reverseWords(self, s: str) -> str:
        i = len(s) - 1
        result = []

        while i >= 0:

            # Skip spaces
            while i >= 0 and s[i] == " ":
                i -= 1

            if i < 0:
                break

            # Mark the end of the word
            j = i

            # Find the beginning of the word
            while i >= 0 and s[i] != " ":
                i -= 1

            result.append(s[i + 1:j + 1])

        return " ".join(result)