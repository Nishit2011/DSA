/*
 * Number of Provinces (Union-Find)
 *
 * Problem: Given an adjacency matrix of n cities, count connected groups (provinces).
 * Example: [[1,1,0],[1,1,0],[0,0,1]]  ->  2
 *
 * Pattern: Graphs (Medium)
 * Trick:   parent[i] = i. find with path compression, union by rank. count-- on every successful union.
 * Time:    O(n² · α(n)) for the matrix
 * Space:   O(n)
 */

function findCircleNum(isConnected) {
  const n = isConnected.length;
  const parent = Array.from({ length: n }, (_, i) => i), rank = new Array(n).fill(0);
  let count = n;
  const find = x => { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
  const union = (a, b) => {
    let ra = find(a), rb = find(b);
    if (ra === rb) return;
    if (rank[ra] < rank[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra;
    if (rank[ra] === rank[rb]) rank[ra]++;
    count--;
  };
  for (let i = 0; i < n; i++)
    for (let j = i + 1; j < n; j++)
      if (isConnected[i][j] === 1) union(i, j);
  return count;
}

// Examples
console.log(findCircleNum([[1,1,0],[1,1,0],[0,0,1]])); // 2
console.log(findCircleNum([[1,0,0],[0,1,0],[0,0,1]])); // 3
console.log(findCircleNum([[1,0,0,1],[0,1,1,0],[0,1,1,1],[1,0,1,1]])); // 1
