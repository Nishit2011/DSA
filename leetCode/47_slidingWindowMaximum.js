/*
 * Sliding Window Maximum
 *
 * Problem: Return the maximum of every window of size k.
 * Example: nums = [1,3,-1,-3,5,3,6,7], k = 3  ->  [3,3,5,5,6,7]
 *
 * Pattern: Sliding Window (Hard)
 * Trick:   Deque of indices with DECREASING values. Pop smaller from the back, expired from the front. Front = max.
 * Time:    O(n)
 * Space:   O(k)
 */

function maxSlidingWindow(nums, k) {
  const dq = [], result = [];
  let head = 0; // dq[head..] is the live deque
  for (let i = 0; i < nums.length; i++) {
    while (dq.length > head && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();
    dq.push(i);
    if (dq[head] <= i - k) head++;
    if (i >= k - 1) result.push(nums[dq[head]]);
  }
  return result;
}

// Examples
console.log(maxSlidingWindow([1,3,-1,-3,5,3,6,7], 3)); // [3,3,5,5,6,7]
console.log(maxSlidingWindow([1], 1)); // [1]
console.log(maxSlidingWindow([9,8,7,6], 2)); // [9,8,7]
