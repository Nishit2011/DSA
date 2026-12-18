/*
 * Rotting Oranges
 *
 * Problem: Each minute, fresh oranges next to rotten ones rot. Minutes until none are fresh, or −1.
 * Example: [[2,1,1],[1,1,0],[0,1,1]]  ->  4
 *
 * Pattern: Graphs (Medium)
 * Trick:   Queue ALL rotten oranges at once (multi-source BFS). Each BFS level = 1 minute. Count fresh; −1 if any left.
 * Time:    O(m·n)
 * Space:   O(m·n)
 */

function orangesRotting(grid) {
  const rows = grid.length, cols = grid[0].length;
  let queue = [], fresh = 0;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 2) queue.push([r, c]);
      else if (grid[r][c] === 1) fresh++;
    }
  let minutes = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (queue.length && fresh > 0) {
    const next = [];
    for (const [r, c] of queue)
      for (const [dr, dc] of dirs) {
        const nr = r + dr, nc = c + dc;
        if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] === 1) {
          grid[nr][nc] = 2; fresh--; next.push([nr, nc]);
        }
      }
    queue = next; minutes++;
  }
  return fresh === 0 ? minutes : -1;
}

// Examples
console.log(orangesRotting([[2,1,1],[1,1,0],[0,1,1]])); // 4
console.log(orangesRotting([[2,1,1],[0,1,1],[1,0,1]])); // -1
console.log(orangesRotting([[0,2]])); // 0
