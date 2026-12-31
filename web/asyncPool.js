/*
 * Run Async Tasks with a Concurrency Limit
 *
 * Problem: runWithLimit(tasks, limit): tasks are functions returning promises. Run at most limit at once; resolve with results in task order.
 * Example: 5 tasks, limit 2  ->  never more than 2 running; results in original order
 *
 * Pattern: JavaScript for the Web (Medium)
 * Trick:   Start `limit` workers. Each worker loops: take the next index, await tasks[i](), store result[i]. Resolve when all workers finish.
 * Time:    O(n) scheduling overhead
 * Space:   O(n)
 */

async function runWithLimit(tasks, limit) {
  const results = new Array(tasks.length);
  let next = 0;
  async function worker() {
    while (next < tasks.length) {
      const i = next++;              // claim a task
      results[i] = await tasks[i]();
    }
  }
  const workers = Array.from({ length: Math.min(limit, tasks.length) }, worker);
  await Promise.all(workers);
  return results;
}

// Example: 5 tasks, at most 2 running at once, results in task order
let running = 0, peak = 0;
const task = (ms, v) => () => new Promise(r => { running++; peak = Math.max(peak, running); setTimeout(() => { running--; r(v); }, ms); });
runWithLimit([task(30, "a"), task(10, "b"), task(20, "c"), task(10, "d"), task(5, "e")], 2)
  .then(out => console.log(out, "peak:", peak)); // ["a","b","c","d","e"] peak: 2
