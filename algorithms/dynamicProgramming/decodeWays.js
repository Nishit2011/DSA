/*
 * Decode Ways
 *
 * Problem: Digits map A=1 … Z=26. How many ways can the string be decoded?
 * Example: '226'  ->  3 (2 2 6, 22 6, 2 26)
 *
 * Pattern: Dynamic Programming (Medium)
 * Trick:   ways[i] = (s[i−1] ≠ '0' ? ways[i−1] : 0) + (10 ≤ s[i−2..i−1] ≤ 26 ? ways[i−2] : 0).
 * Time:    O(n)
 * Space:   O(1)
 */

function numDecodings(s) {
  if (!s.length || s[0] === '0') return 0;
  let prev2 = 1, prev1 = 1; // ways for '' and for s[0]
  for (let i = 2; i <= s.length; i++) {
    let cur = 0;
    if (s[i - 1] !== '0') cur += prev1;
    const two = Number(s.slice(i - 2, i));
    if (two >= 10 && two <= 26) cur += prev2;
    prev2 = prev1; prev1 = cur;
  }
  return prev1;
}

// Examples
console.log(numDecodings("12")); // 2
console.log(numDecodings("226")); // 3
console.log(numDecodings("06")); // 0
console.log(numDecodings("100")); // 0
console.log(numDecodings("11106")); // 2
