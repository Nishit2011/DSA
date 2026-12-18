/*
 * Diameter of Binary Tree
 *
 * Problem: Length (in edges) of the longest path between any two nodes.
 * Example: [1,2,3,4,5]  ->  3 (4→2→1→3)
 *
 * Pattern: Trees (Easy)
 * Trick:   DFS returns HEIGHT. At each node, best = max(best, leftH + rightH).
 * Time:    O(n)
 * Space:   O(h)
 */

// Helpers so this file runs on its own
class TreeNode { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }
function fromLevel(a) { if (!a.length || a[0] === null) return null; const root = new TreeNode(a[0]); const q = [root]; let i = 1; while (i < a.length) { const n = q.shift(); if (i < a.length && a[i] !== null) { n.left = new TreeNode(a[i]); q.push(n.left); } i++; if (i < a.length && a[i] !== null) { n.right = new TreeNode(a[i]); q.push(n.right); } i++; } return root; }
function toLevel(root) { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (n) { out.push(n.val); q.push(n.left, n.right); } else out.push(null); } while (out.length && out[out.length - 1] === null) out.pop(); return out; }

function diameterOfBinaryTree(root) {
  let best = 0;
  function height(node) {
    if (!node) return 0;
    const l = height(node.left), r = height(node.right);
    best = Math.max(best, l + r); // path bending at this node
    return 1 + Math.max(l, r);
  }
  height(root);
  return best;
}

// Examples
console.log((() => { return diameterOfBinaryTree(fromLevel([1,2,3,4,5])) })()); // 3  — [1,2,3,4,5]
console.log((() => { return diameterOfBinaryTree(fromLevel([1,2])) })()); // 1  — [1,2]
console.log((() => { return diameterOfBinaryTree(fromLevel([1,2,null,3,4,5,null,null,6])) })()); // 4  — longest path not through the root
