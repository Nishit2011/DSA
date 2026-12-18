/*
 * Edit Distance
 *
 * Problem: Minimum insertions, deletions and replacements to turn word1 into word2.
 * Example: 'horse', 'ros'  ->  3
 *
 * Pattern: Dynamic Programming (Medium)
 * Trick:   dp[i][j]: chars equal → dp[i−1][j−1]; else 1 + min(insert dp[i][j−1], delete dp[i−1][j], replace dp[i−1][j−1]). Base: dp[i][0] = i, dp[0][j] = j.
 * Time:    O(m·n)
 * Space:   O(m·n); O(n) with rolling rows
 */

function minDistance(word1, word2) {
  const m = word1.length, n = word2.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => (i === 0 ? j : j === 0 ? i : 0)));
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = word1[i - 1] === word2[j - 1]
        ? dp[i - 1][j - 1]
        : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
  return dp[m][n];
}

// Examples
console.log(minDistance("horse", "ros")); // 3
console.log(minDistance("intention", "execution")); // 5
console.log(minDistance("", "abc")); // 3
