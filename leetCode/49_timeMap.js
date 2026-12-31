/*
 * Time Based Key-Value Store
 *
 * Problem: Store values per key with timestamps; get(key, t) returns the value with the largest timestamp ≤ t.
 * Example: set('foo','bar',1); get('foo',3); set('foo','bar2',4); get('foo',4)  ->  'bar', 'bar2'
 *
 * Pattern: Binary Search (Medium)
 * Trick:   Map key → array of [time, value] (times increase). get = binary search for the last time ≤ t.
 * Time:    set O(1), get O(log n)
 * Space:   O(total sets)
 */

class TimeMap {
  constructor() { this.store = new Map(); }
  set(key, value, timestamp) {
    if (!this.store.has(key)) this.store.set(key, []);
    this.store.get(key).push([timestamp, value]);
  }
  get(key, timestamp) {
    const arr = this.store.get(key) || [];
    let lo = 0, hi = arr.length - 1, result = '';
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (arr[mid][0] <= timestamp) { result = arr[mid][1]; lo = mid + 1; }
      else hi = mid - 1;
    }
    return result;
  }
}

// Examples
console.log((() => { const m = new TimeMap(); m.set('foo','bar',1); const a = m.get('foo',1), b = m.get('foo',3); m.set('foo','bar2',4); return [a, b, m.get('foo',4), m.get('foo',5), m.get('foo',0)] })()); // ["bar","bar","bar2","bar2",""]  — set/get across versions
console.log((() => { const m = new TimeMap(); return m.get('x', 10) })()); // ""  — unknown key
