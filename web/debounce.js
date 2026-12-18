/*
 * Debounce
 *
 * Problem: debounce(fn, wait) returns a function that only calls fn after wait ms have passed with no new calls, using the latest arguments.
 * Example: calls at t=0, 50, 120 with wait 100  ->  fn runs once, at t=220, with the third call's args
 *
 * Pattern: JavaScript for the Web (Medium)
 * Trick:   Closure holds one timer. Each call: clearTimeout(timer); timer = setTimeout(() => fn.apply(this, args), wait).
 * Time:    O(1) per call
 * Space:   O(1)
 */

function debounce(fn, wait) {
  let timer = null;
  function debounced(...args) {
    clearTimeout(timer);
    timer = setTimeout(() => { timer = null; fn.apply(this, args); }, wait);
  }
  debounced.cancel = () => { clearTimeout(timer); timer = null; };
  return debounced;
}

// Example: only the last call in a burst runs
const log = debounce(msg => console.log("debounced:", msg), 100);
log("a"); log("b"); log("c"); // prints "debounced: c" once, ~100ms later
