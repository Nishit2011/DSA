/*
 * Generate Parentheses
 *
 * Problem: Generate all valid strings of n pairs of parentheses.
 * Example: n = 3  ->  ((())), (()()), (())(), ()(()), ()()()
 *
 * Pattern: Backtracking (Medium)
 * Trick:   Add '(' if open < n. Add ')' if close < open. Done at length 2n.
 * Time:    O(4ⁿ / √n) — the Catalan number of results × n
 * Space:   O(n) recursion
 */

function generateParenthesis(n) {
  const result = [];
  function bt(cur, open, close) {
    if (cur.length === 2 * n) { result.push(cur); return; }
    if (open < n) bt(cur + '(', open + 1, close);
    if (close < open) bt(cur + ')', open, close + 1);
  }
  bt('', 0, 0);
  return result;
}

// Examples
console.log(generateParenthesis(3)); // ["((()))","(()())","(())()","()(())","()()()"]
console.log(generateParenthesis(1)); // ["()"]
