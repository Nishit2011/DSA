/*
 * Binary Tree Maximum Path Sum
 *
 * Problem: Maximum sum of any path (any start and end node, following edges). Values can be negative.
 * Example: [-10,9,20,null,null,15,7]  ->  42 (15→20→7)
 *
 * Pattern: Trees (Hard)
 * Trick:   gain(node) = val + max(0, gainL, gainR). Best = max(best, val + max(0,gainL) + max(0,gainR)).
 * Time:    O(n)
 * Space:   O(h)
 */

// Helpers so this file runs on its own
class TreeNode { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }
function fromLevel(a) { if (!a.length || a[0] === null) return null; const root = new TreeNode(a[0]); const q = [root]; let i = 1; while (i < a.length) { const n = q.shift(); if (i < a.length && a[i] !== null) { n.left = new TreeNode(a[i]); q.push(n.left); } i++; if (i < a.length && a[i] !== null) { n.right = new TreeNode(a[i]); q.push(n.right); } i++; } return root; }
function toLevel(root) { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (n) { out.push(n.val); q.push(n.left, n.right); } else out.push(null); } while (out.length && out[out.length - 1] === null) out.pop(); return out; }

function maxPathSum(root) {
  let best = -Infinity;
  function gain(node) {
    if (!node) return 0;
    const l = Math.max(0, gain(node.left));
    const r = Math.max(0, gain(node.right));
    best = Math.max(best, node.val + l + r);
    return node.val + Math.max(l, r);
  }
  gain(root);
  return best;
}

// Examples
console.log((() => { return maxPathSum(fromLevel([1,2,3])) })()); // 6  — [1,2,3]
console.log((() => { return maxPathSum(fromLevel([-10,9,20,null,null,15,7])) })()); // 42  — [-10,9,20,null,null,15,7]
console.log((() => { return maxPathSum(fromLevel([-3])) })()); // -3  — single negative node
