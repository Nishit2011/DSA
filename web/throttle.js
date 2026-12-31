/*
 * Throttle
 *
 * Problem: throttle(fn, wait): call fn immediately, then at most once per wait ms; a call made during the wait runs at the end of it with the latest args (trailing call).
 * Example: calls at t=0, 30, 60 with wait 100  ->  fn(args@0) at t=0, fn(args@60) at t=100
 *
 * Pattern: JavaScript for the Web (Medium)
 * Trick:   If not cooling down → call now, start cooldown. Else remember latest args. When cooldown ends, if args are pending → call with them and start a new cooldown.
 * Time:    O(1) per call
 * Space:   O(1)
 */

function throttle(fn, wait) {
  let cooling = false, pendingArgs = null, pendingThis = null;
  function release() {
    if (pendingArgs) {
      fn.apply(pendingThis, pendingArgs);
      pendingArgs = pendingThis = null;
      setTimeout(release, wait);
    } else cooling = false;
  }
  return function (...args) {
    if (cooling) { pendingArgs = args; pendingThis = this; return; }
    fn.apply(this, args);
    cooling = true;
    setTimeout(release, wait);
  };
}

// Example: runs at most once per 100ms, with a trailing call
const t = throttle(x => console.log("throttled:", x), 100);
t(1); t(2); t(3); // prints 1 now, then 3 after ~100ms
