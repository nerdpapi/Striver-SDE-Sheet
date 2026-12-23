"""
Problem: 31. Next Permutation
Approach: Brute Force - Recursion and Backtracking
Time: O(n! * n * log(n!))
Space: O(n! * n)
"""

class Solution:
    def nextPermutation(self, nums: list[int]) -> None:
        n = len(nums)
        permutations = []

        def generate(index):
            # Base case
            if index == n:
                permutations.append(nums[:])
                return

            for i in range(index, n):
                # Swap
                nums[index], nums[i] = nums[i], nums[index]

                # Recursion
                generate(index + 1)

                # Backtrack
                nums[index], nums[i] = nums[i], nums[index]

        generate(0)

        permutations.sort()

        for perm in permutations:
            if perm > nums:
                nums[:] = perm
                return

        # If no greater permutation exists
        nums[:] = permutations[0]