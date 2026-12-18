/*
 * 3Sum
 *
 * Problem: Find all unique triplets that add up to zero.
 * Example: [-1,0,1,2,-1,-4]  ->  [[-1,-1,2],[-1,0,1]]
 *
 * Pattern: Two Pointers (Medium)
 * Trick:   Sort. Fix i, two-pointer the rest. Skip equal neighbours at BOTH levels.
 * Time:    O(n²)
 * Space:   O(1) extra (sorting aside)
 */

function threeSum(nums) {
  nums = [...nums].sort((a, b) => a - b);
  const result = [];
  for (let i = 0; i < nums.length - 2; i++) {
    if (nums[i] > 0) break;
    if (i > 0 && nums[i] === nums[i - 1]) continue; // skip duplicate anchors
    let left = i + 1, right = nums.length - 1;
    while (left < right) {
      const sum = nums[i] + nums[left] + nums[right];
      if (sum < 0) left++;
      else if (sum > 0) right--;
      else {
        result.push([nums[i], nums[left], nums[right]]);
        while (left < right && nums[left] === nums[left + 1]) left++;
        while (left < right && nums[right] === nums[right - 1]) right--;
        left++; right--;
      }
    }
  }
  return result;
}

// Examples
console.log(threeSum([-1,0,1,2,-1,-4])); // [[-1,-1,2],[-1,0,1]]
console.log(threeSum([0,1,1])); // []
console.log(threeSum([0,0,0,0])); // [[0,0,0]]
