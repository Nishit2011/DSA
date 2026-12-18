/*
 * Subarray Sum Equals K
 *
 * Problem: Count the contiguous subarrays whose sum is exactly k. Numbers can be negative.
 * Example: nums = [1,1,1], k = 2  ->  2
 *
 * Pattern: Arrays & Hashing (Medium)
 * Trick:   Running sum. Answer += count[sum − k]. Seed count[0] = 1.
 * Time:    O(n)
 * Space:   O(n)
 */

function subarraySum(nums, k) {
  const count = new Map([[0, 1]]); // empty prefix
  let sum = 0, answer = 0;
  for (const x of nums) {
    sum += x;
    answer += count.get(sum - k) || 0;
    count.set(sum, (count.get(sum) || 0) + 1);
  }
  return answer;
}

// Examples
console.log(subarraySum([1,1,1], 2)); // 2
console.log(subarraySum([1,2,3], 3)); // 2
console.log(subarraySum([1,-1,0], 0)); // 3
console.log(subarraySum([3,4,7,2,-3,1,4,2], 7)); // 4
