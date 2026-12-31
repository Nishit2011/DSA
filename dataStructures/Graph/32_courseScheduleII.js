/*
 * Course Schedule II (Topological Sort)
 *
 * Problem: Return an order to take all courses given prerequisite pairs, or [] if impossible.
 * Example: 4, [[1,0],[2,0],[3,1],[3,2]]  ->  [0,1,2,3] or [0,2,1,3]
 *
 * Pattern: Graphs (Medium)
 * Trick:   Kahn's algorithm: in-degree counts, queue all 0s, pop → output → decrement neighbours → push new 0s. Output length < n → cycle.
 * Time:    O(V + E)
 * Space:   O(V + E)
 */

function findOrder(numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) { graph[pre].push(course); indegree[course]++; }
  const queue = [];
  for (let c = 0; c < numCourses; c++) if (indegree[c] === 0) queue.push(c);
  const order = [];
  for (let head = 0; head < queue.length; head++) {
    const c = queue[head];
    order.push(c);
    for (const next of graph[c]) if (--indegree[next] === 0) queue.push(next);
  }
  return order.length === numCourses ? order : [];
}

// Examples
console.log(findOrder(2, [[1,0]])); // [0,1]
console.log(findOrder(4, [[1,0],[2,0],[3,1],[3,2]])); // [0,1,2,3]
console.log(findOrder(2, [[1,0],[0,1]])); // []
