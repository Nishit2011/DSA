/*
 * Flatten a Nested Array
 *
 * Problem: Implement flatten(arr, depth = Infinity) like Array.prototype.flat, without using flat.
 * Example: [1, [2, [3, [4]]]], depth 1  ->  [1, 2, [3, [4]]]
 *
 * Pattern: JavaScript for the Web (Easy)
 * Trick:   Recursive: for each item, if array and depth > 0 → push(...flatten(item, depth − 1)) else push(item). Iterative: stack of [item, depth].
 * Time:    O(total elements)
 * Space:   O(depth) recursion + output
 */

function flatten(arr, depth = Infinity) {
  const result = [];
  for (const item of arr) {
    if (Array.isArray(item) && depth > 0) result.push(...flatten(item, depth - 1));
    else result.push(item);
  }
  return result;
}

// Examples
console.log(flatten([1,[2,[3,[4]]]])); // [1,2,3,4]
console.log(flatten([1,[2,[3,[4]]]], 1)); // [1,2,[3,[4]]]
console.log(flatten([[],[[]],5])); // [5]
