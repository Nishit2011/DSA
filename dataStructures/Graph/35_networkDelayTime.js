/*
 * Network Delay Time (Dijkstra)
 *
 * Problem: Directed weighted edges [u, v, w]. A signal starts at k. Time until all n nodes receive it, or −1.
 * Example: times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2  ->  2
 *
 * Pattern: Graphs (Medium)
 * Trick:   Min-heap of [dist, node]. Pop the closest unvisited node; its distance is final; relax its edges.
 * Time:    O(E log E)
 * Space:   O(V + E)
 */

function networkDelayTime(times, n, k) {
  const graph = new Map();
  for (const [u, v, w] of times) {
    if (!graph.has(u)) graph.set(u, []);
    graph.get(u).push([v, w]);
  }
  // tiny min-heap of [dist, node]
  const heap = [[0, k]];
  const push = x => { heap.push(x); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const dist = new Map();
  while (heap.length) {
    const [d, u] = pop();
    if (dist.has(u)) continue; // stale entry
    dist.set(u, d);
    for (const [v, w] of graph.get(u) || []) if (!dist.has(v)) push([d + w, v]);
  }
  return dist.size === n ? Math.max(...dist.values()) : -1;
}

// Examples
console.log(networkDelayTime([[2,1,1],[2,3,1],[3,4,1]], 4, 2)); // 2
console.log(networkDelayTime([[1,2,1]], 2, 1)); // 1
console.log(networkDelayTime([[1,2,1]], 2, 2)); // -1
console.log(networkDelayTime([[1,2,4],[1,3,1],[3,2,1]], 3, 1)); // 2
