/*
 * Word Search
 *
 * Problem: Does the word exist in the grid as a path of adjacent cells (each used once)?
 * Example: board ABCE/SFCS/ADEE, word 'ABCCED'  ->  true
 *
 * Pattern: Backtracking (Medium)
 * Trick:   DFS(r, c, i): bounds/mismatch → false; i = last → true; mark '#', try 4 directions, restore.
 * Time:    O(m·n · 3^L)
 * Space:   O(L) recursion
 */

function exist(board, word) {
  const rows = board.length, cols = board[0].length;
  function dfs(r, c, i) {
    if (r < 0 || c < 0 || r >= rows || c >= cols || board[r][c] !== word[i]) return false;
    if (i === word.length - 1) return true;
    const tmp = board[r][c];
    board[r][c] = '#'; // mark as used
    const found = dfs(r + 1, c, i + 1) || dfs(r - 1, c, i + 1) || dfs(r, c + 1, i + 1) || dfs(r, c - 1, i + 1);
    board[r][c] = tmp; // backtrack
    return found;
  }
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      if (dfs(r, c, 0)) return true;
  return false;
}

// Examples
console.log(exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCCED")); // true
console.log(exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "SEE")); // true
console.log(exist([["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], "ABCB")); // false
