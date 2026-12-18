/*
 * Trapping Rain Water
 *
 * Problem: Bars of given heights; how much rain water is trapped between them?
 * Example: [0,1,0,2,1,0,1,3,2,1,2,1]  ->  6
 *
 * Pattern: Two Pointers (Hard)
 * Trick:   Water at i = min(maxLeft, maxRight) − h[i]. Move the side with the smaller max.
 * Time:    O(n)
 * Space:   O(1)
 */

function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0, water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      water += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      water += rightMax - height[right];
      right--;
    }
  }
  return water;
}

// Examples
console.log(trap([0,1,0,2,1,0,1,3,2,1,2,1])); // 6
console.log(trap([4,2,0,3,2,5])); // 9
console.log(trap([])); // 0
