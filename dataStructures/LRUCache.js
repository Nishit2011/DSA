/*
 * LRU Cache
 *
 * Problem: A cache with capacity; get and put in O(1); evict the least recently used key when full.
 * Example: cap 2: put(1,1); put(2,2); get(1); put(3,3); get(2)  ->  1, -1 (2 was evicted)
 *
 * Pattern: Core Data Structures (Medium)
 * Trick:   Map + recency order. In JS, a Map keeps insertion order: on get, delete and re-set; evict map.keys().next().value.
 * Time:    O(1) per operation
 * Space:   O(capacity)
 */

class LRUCache {
  constructor(capacity) { this.capacity = capacity; this.map = new Map(); }
  get(key) {
    if (!this.map.has(key)) return -1;
    const value = this.map.get(key);
    this.map.delete(key); this.map.set(key, value); // now most recent
    return value;
  }
  put(key, value) {
    if (this.map.has(key)) this.map.delete(key);
    this.map.set(key, value);
    if (this.map.size > this.capacity) this.map.delete(this.map.keys().next().value); // oldest
  }
}

// Examples
console.log((() => { const c = new LRUCache(2); c.put(1,1); c.put(2,2); const a = c.get(1); c.put(3,3); const b = c.get(2); c.put(4,4); return [a, b, c.get(1), c.get(3), c.get(4)] })()); // [1,-1,-1,3,4]  — LeetCode example
console.log((() => { const c = new LRUCache(2); c.put(1,1); c.put(2,2); c.put(1,10); c.put(3,3); return [c.get(1), c.get(2), c.get(3)] })()); // [10,-1,3]  — updating a key refreshes it
