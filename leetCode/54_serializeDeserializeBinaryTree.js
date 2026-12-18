/*
 * Serialize and Deserialize Binary Tree
 *
 * Problem: Write serialize(root) → string and deserialize(string) → identical tree.
 * Example: [1,2,3,null,null,4,5]  ->  round-trips to the same tree
 *
 * Pattern: Trees (Hard)
 * Trick:   Preorder with '#' for null. Deserialize by reading tokens in the same preorder with an index.
 * Time:    O(n) both ways
 * Space:   O(n)
 */

// Helpers so this file runs on its own
class TreeNode { constructor(val, left = null, right = null) { this.val = val; this.left = left; this.right = right; } }
function fromLevel(a) { if (!a.length || a[0] === null) return null; const root = new TreeNode(a[0]); const q = [root]; let i = 1; while (i < a.length) { const n = q.shift(); if (i < a.length && a[i] !== null) { n.left = new TreeNode(a[i]); q.push(n.left); } i++; if (i < a.length && a[i] !== null) { n.right = new TreeNode(a[i]); q.push(n.right); } i++; } return root; }
function toLevel(root) { const out = []; const q = [root]; while (q.length) { const n = q.shift(); if (n) { out.push(n.val); q.push(n.left, n.right); } else out.push(null); } while (out.length && out[out.length - 1] === null) out.pop(); return out; }

function serialize(root) {
  const out = [];
  (function dfs(node) {
    if (!node) { out.push('#'); return; }
    out.push(node.val);
    dfs(node.left);
    dfs(node.right);
  })(root);
  return out.join(',');
}

function deserialize(data) {
  const tokens = data.split(',');
  let i = 0;
  function build() {
    const t = tokens[i++];
    if (t === '#') return null;
    const node = new TreeNode(Number(t));
    node.left = build();
    node.right = build();
    return node;
  }
  return build();
}

// Examples
console.log((() => { return toLevel(deserialize(serialize(fromLevel([1,2,3,null,null,4,5])))) })()); // [1,2,3,null,null,4,5]  — round-trip [1,2,3,null,null,4,5]
console.log((() => { return toLevel(deserialize(serialize(null))) })()); // []  — empty tree
console.log((() => { return toLevel(deserialize(serialize(fromLevel([-1,null,-2,-3])))) })()); // [-1,null,-2,-3]  — negatives, right-leaning
