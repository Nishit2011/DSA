/*
 * Find Median from Data Stream
 *
 * Problem: Support addNum(x) and findMedian() over a growing stream of numbers.
 * Example: add 1, add 2, median, add 3, median  ->  1.5, 2
 *
 * Pattern: Heap / Priority Queue (Hard)
 * Trick:   Max-heap for the LOW half, min-heap for the HIGH half. Keep sizes equal or low +1. Median = tops.
 * Time:    addNum O(log n), findMedian O(1)
 * Space:   O(n)
 */

class Heap {
  constructor(cmp) { this.a = []; this.cmp = cmp; }
  size() { return this.a.length; }
  peek() { return this.a[0]; }
  push(v) {
    const a = this.a; a.push(v); let i = a.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (this.cmp(a[i], a[p]) >= 0) break; [a[i], a[p]] = [a[p], a[i]]; i = p; }
  }
  pop() {
    const a = this.a, top = a[0], last = a.pop();
    if (a.length) {
      a[0] = last; let i = 0;
      for (;;) {
        const l = 2 * i + 1, r = l + 1; let m = i;
        if (l < a.length && this.cmp(a[l], a[m]) < 0) m = l;
        if (r < a.length && this.cmp(a[r], a[m]) < 0) m = r;
        if (m === i) break;
        [a[i], a[m]] = [a[m], a[i]]; i = m;
      }
    }
    return top;
  }
}

class MedianFinder {
  constructor() {
    this.low = new Heap((x, y) => y - x);  // max-heap
    this.high = new Heap((x, y) => x - y); // min-heap
  }
  addNum(num) {
    this.low.push(num);
    this.high.push(this.low.pop());
    if (this.high.size() > this.low.size()) this.low.push(this.high.pop());
  }
  findMedian() {
    if (this.low.size() > this.high.size()) return this.low.peek();
    return (this.low.peek() + this.high.peek()) / 2;
  }
}

// Examples
console.log((() => { const m = new MedianFinder(); m.addNum(1); m.addNum(2); const a = m.findMedian(); m.addNum(3); return [a, m.findMedian()] })()); // [1.5,2]  — 1, 2 → 1.5; 3 → 2
console.log((() => { const m = new MedianFinder(); [5,15,1,3].forEach(x => m.addNum(x)); return m.findMedian() })()); // 4  — 5,15,1,3 → 4
console.log((() => { const m = new MedianFinder(); [-1,-2,-3,-4,-5].forEach(x => m.addNum(x)); return m.findMedian() })()); // -3  — negatives
