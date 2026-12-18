/*
 * Merge K Sorted Lists
 *
 * Problem: Merge k sorted linked lists into one sorted list.
 * Example: [[1,4,5],[1,3,4],[2,6]]  ->  1→1→2→3→4→4→5→6
 *
 * Pattern: Heap / Priority Queue (Hard)
 * Trick:   Divide and conquer: merge pairs until one list is left (reuse Merge Two Lists). Or a min-heap of k heads.
 * Time:    O(N log k), N = total nodes
 * Space:   O(1) extra (iterative pairing)
 */

// Helpers so this file runs on its own
class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }
function fromArr(a) { const d = new ListNode(0); let t = d; for (const v of a) { t.next = new ListNode(v); t = t.next; } return d.next; }
function toArr(h) { const out = []; while (h) { out.push(h.val); h = h.next; } return out; }

function mergeKLists(lists) {
  if (!lists.length) return null;
  const merge2 = (a, b) => {
    const dummy = new ListNode(0); let tail = dummy;
    while (a && b) {
      if (a.val <= b.val) { tail.next = a; a = a.next; } else { tail.next = b; b = b.next; }
      tail = tail.next;
    }
    tail.next = a || b;
    return dummy.next;
  };
  while (lists.length > 1) {
    const next = [];
    for (let i = 0; i < lists.length; i += 2) next.push(merge2(lists[i], lists[i + 1] || null));
    lists = next;
  }
  return lists[0];
}

// Examples
console.log((() => { return toArr(mergeKLists([[1,4,5],[1,3,4],[2,6]].map(fromArr))) })()); // [1,1,2,3,4,4,5,6]  — [[1,4,5],[1,3,4],[2,6]]
console.log((() => { return toArr(mergeKLists([])) })()); // []  — no lists
console.log((() => { return toArr(mergeKLists([[],[1]].map(fromArr))) })()); // [1]  — [[],[1]]
