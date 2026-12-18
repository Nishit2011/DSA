/*
 * Longest Common Subsequence
 *
 * Problem: Length of the longest subsequence common to two strings.
 * Example: 'abcde', 'ace'  ->  3
 *
 * Pattern: Dynamic Programming (Medium)
 * Trick:   dp[i][j]: match → dp[i−1][j−1] + 1, else max(dp[i−1][j], dp[i][j−1]).
 * Time:    O(m·n)
 * Space:   O(m·n); O(min(m, n)) with two rows
 */

function longestCommonSubsequence(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i - 1] === b[j - 1] ? dp[i - 1][j - 1] + 1 : Math.max(dp[i - 1][j], dp[i][j - 1]);
  return dp[m][n];
}

// Examples
console.log(longestCommonSubsequence("abcde", "ace")); // 3
console.log(longestCommonSubsequence("abc", "abc")); // 3
console.log(longestCommonSubsequence("abc", "def")); // 0
