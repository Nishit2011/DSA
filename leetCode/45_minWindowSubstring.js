/*
 * Minimum Window Substring
 *
 * Problem: Smallest substring of s containing every character of t (with multiplicity).
 * Example: s = 'ADOBECODEBANC', t = 'ABC'  ->  'BANC'
 *
 * Pattern: Sliding Window (Hard)
 * Trick:   need = counts of t, missing = t.length. Expand right; while missing === 0, record and shrink left.
 * Time:    O(|s| + |t|)
 * Space:   O(alphabet)
 */

function minWindow(s, t) {
  if (!t) return '';
  const need = new Map();
  for (const c of t) need.set(c, (need.get(c) || 0) + 1);
  let missing = t.length, left = 0, bestStart = 0, bestLen = Infinity;
  for (let right = 0; right < s.length; right++) {
    const c = s[right];
    if ((need.get(c) || 0) > 0) missing--;
    need.set(c, (need.get(c) || 0) - 1);
    while (missing === 0) {
      if (right - left + 1 < bestLen) { bestLen = right - left + 1; bestStart = left; }
      const d = s[left];
      need.set(d, need.get(d) + 1);
      if (need.get(d) > 0) missing++;
      left++;
    }
  }
  return bestLen === Infinity ? '' : s.substring(bestStart, bestStart + bestLen);
}

// Examples
console.log(minWindow("ADOBECODEBANC", "ABC")); // "BANC"
console.log(minWindow("a", "a")); // "a"
console.log(minWindow("a", "aa")); // ""
console.log(minWindow("aaflslflsldkalskaaa", "aaa")); // "aaa"
