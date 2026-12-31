/*
 * Implement Promise.all
 *
 * Problem: Write promiseAll(items) that resolves to an array of results in input order, or rejects as soon as any item rejects.
 * Example: [1, Promise.resolve(2), delay(10, 3)]  ->  [1, 2, 3]
 *
 * Pattern: JavaScript for the Web (Medium)
 * Trick:   results[i] = value; when done === n resolve(results). Wrap each item in Promise.resolve. Empty input → resolve([]).
 * Time:    O(n)
 * Space:   O(n)
 */

function promiseAll(items) {
  return new Promise((resolve, reject) => {
    const n = items.length, results = new Array(n);
    let done = 0;
    if (n === 0) return resolve(results);
    items.forEach((item, i) => {
      Promise.resolve(item).then(value => {
        results[i] = value;            // keep input order
        if (++done === n) resolve(results);
      }, reject);                       // first failure wins
    });
  });
}

// Examples
const delay = (ms, v) => new Promise(r => setTimeout(() => r(v), ms));
promiseAll([1, Promise.resolve(2), delay(50, 3)]).then(v => console.log(v)); // [1, 2, 3]
promiseAll([delay(30, "slow"), delay(10, "fast")]).then(v => console.log(v)); // ["slow", "fast"] (input order)
promiseAll([delay(10, 1), Promise.reject(new Error("boom"))]).catch(e => console.log("rejected:", e.message)); // rejected: boom
