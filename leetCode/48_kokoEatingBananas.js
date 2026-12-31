/*
 * Koko Eating Bananas
 *
 * Problem: Piles of bananas, h hours. Find the minimum eating speed k (bananas/hour, one pile per hour max) to finish in time.
 * Example: piles = [3,6,7,11], h = 8  ->  4
 *
 * Pattern: Binary Search (Medium)
 * Trick:   Binary search the speed in [1, max(piles)]. Feasible if Σ ceil(p / k) ≤ h. Find the FIRST feasible.
 * Time:    O(n log M), M = max pile
 * Space:   O(1)
 */

function minEatingSpeed(piles, h) {
  let lo = 1, hi = Math.max(...piles);
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    let hours = 0;
    for (const p of piles) hours += Math.ceil(p / mid);
    if (hours <= h) hi = mid; // mid works, try slower
    else lo = mid + 1;
  }
  return lo;
}

// Examples
console.log(minEatingSpeed([3,6,7,11], 8)); // 4
console.log(minEatingSpeed([30,11,23,4,20], 5)); // 30
console.log(minEatingSpeed([30,11,23,4,20], 6)); // 23
