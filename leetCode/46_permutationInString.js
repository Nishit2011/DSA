/*
 * Permutation in String
 *
 * Problem: Does s2 contain any permutation of s1 as a contiguous substring?
 * Example: s1 = 'ab', s2 = 'eidbaooo'  ->  true ('ba')
 *
 * Pattern: Sliding Window (Medium)
 * Trick:   Fixed window of |s1|. Add the new char, drop the old one, compare 26 counts (or track matches).
 * Time:    O(26 · n) = O(n)
 * Space:   O(1)
 */

function checkInclusion(s1, s2) {
  if (s1.length > s2.length) return false;
  const a = new Array(26).fill(0), b = new Array(26).fill(0);
  const idx = c => c.charCodeAt(0) - 97;
  for (let i = 0; i < s1.length; i++) { a[idx(s1[i])]++; b[idx(s2[i])]++; }
  const same = () => a.every((v, i) => v === b[i]);
  if (same()) return true;
  for (let i = s1.length; i < s2.length; i++) {
    b[idx(s2[i])]++;
    b[idx(s2[i - s1.length])]--;
    if (same()) return true;
  }
  return false;
}

// Examples
console.log(checkInclusion("ab", "eidbaooo")); // true
console.log(checkInclusion("ab", "eidboaoo")); // false
console.log(checkInclusion("adc", "dcda")); // true
