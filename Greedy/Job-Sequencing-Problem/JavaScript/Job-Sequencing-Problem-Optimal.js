
/*
 * Problem: Job Sequencing Problem
 * Approach: Optimal - Greedy + Min Heap
 *
 * Time Complexity: O(n log n)
 * Space Complexity: O(n)
 */

class MinHeap {
    constructor() {
        this.heap = [];
    }

    size() {
        return this.heap.length;
    }

    push(value) {
        this.heap.push(value);

        let i = this.heap.length - 1;

        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);

            if (this.heap[parent] <= this.heap[i]) {
                break;
            }

            [this.heap[parent], this.heap[i]] =
                [this.heap[i], this.heap[parent]];

            i = parent;
        }
    }

    pop() {
        if (this.heap.length === 0) {
            return undefined;
        }

        let min = this.heap[0];
        let last = this.heap.pop();

        if (this.heap.length > 0) {
            this.heap[0] = last;

            let i = 0;

            while (true) {
                let left = 2 * i + 1;
                let right = 2 * i + 2;
                let smallest = i;

                if (
                    left < this.heap.length &&
                    this.heap[left] < this.heap[smallest]
                ) {
                    smallest = left;
                }

                if (
                    right < this.heap.length &&
                    this.heap[right] < this.heap[smallest]
                ) {
                    smallest = right;
                }

                if (smallest === i) {
                    break;
                }

                [this.heap[i], this.heap[smallest]] =
                    [this.heap[smallest], this.heap[i]];

                i = smallest;
            }
        }

        return min;
    }
}

class Solution {
    jobSequencing(deadline, profit) {
        let n = deadline.length;

        let jobs = deadline.map((d, i) => [d, profit[i]]);

        jobs.sort((a, b) => a[0] - b[0]);

        let minHeap = new MinHeap();

        for (let i = 0; i < n; i++) {

            minHeap.push(jobs[i][1]);

            if (minHeap.size() > jobs[i][0]) {
                minHeap.pop();
            }
        }

        let totalProfit = minHeap.heap.reduce(
            (sum, value) => sum + value, 0
        );

        return [minHeap.size(), totalProfit];
    }
}
