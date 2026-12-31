/*
 * Longest Palindromic Substring
 *
 * Problem: Return the longest palindromic substring.
 * Example: 'babad'  ->  'bab' (or 'aba')
 *
 * Pattern: Dynamic Programming (Medium)
 * Trick:   Expand around each of 2n − 1 centres (each char, each gap). Keep the longest.
 * Time:    O(n²)
 * Space:   O(1)
 */

function longestPalindrome(s) {
  let start = 0, len = 0;
  const expand = (l, r) => {
    while (l >= 0 && r < s.length && s[l] === s[r]) { l--; r++; }
    if (r - l - 1 > len) { len = r - l - 1; start = l + 1; }
  };
  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }
  return s.substring(start, start + len);
}

// Examples
console.log(longestPalindrome("cbbd")); // "bb"
console.log(longestPalindrome("a")); // "a"
console.log(longestPalindrome("forgeeksskeegfor")); // "geeksskeeg"
console.log(longestPalindrome("babad")); // "bab"
