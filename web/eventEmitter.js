/*
 * Event Emitter
 *
 * Problem: Implement on(event, fn) returning an unsubscribe function, once(event, fn), off(event, fn) and emit(event, ...args).
 * Example: on('a', f); emit('a', 1); off('a', f); emit('a', 2)  ->  f called once with 1
 *
 * Pattern: JavaScript for the Web (Medium)
 * Trick:   Map<event, listener[]>. emit iterates a COPY. once wraps fn and removes the wrapper on first call.
 * Time:    on O(1), off O(k), emit O(k) for k listeners
 * Space:   O(total listeners)
 */

class EventEmitter {
  constructor() { this.events = new Map(); }
  on(event, fn) {
    if (!this.events.has(event)) this.events.set(event, []);
    this.events.get(event).push(fn);
    return () => this.off(event, fn);
  }
  once(event, fn) {
    const wrapper = (...args) => { this.off(event, wrapper); fn.apply(this, args); };
    wrapper.original = fn;
    return this.on(event, wrapper);
  }
  off(event, fn) {
    const list = this.events.get(event);
    if (!list) return;
    const i = list.findIndex(l => l === fn || l.original === fn);
    if (i !== -1) list.splice(i, 1);
  }
  emit(event, ...args) {
    const list = this.events.get(event);
    if (!list || !list.length) return false;
    for (const l of [...list]) l.apply(this, args); // copy: listeners may unsubscribe
    return true;
  }
}

// Examples
console.log((() => { const e = new EventEmitter(), log = []; const f = x => log.push('f' + x); e.on('a', f); e.emit('a', 1); e.off('a', f); e.emit('a', 2); return log })()); // ["f1"]  — on, emit, off
console.log((() => { const e = new EventEmitter(), log = []; e.once('a', x => log.push('once' + x)); e.on('a', x => log.push('on' + x)); e.emit('a', 1); e.emit('a', 2); return log })()); // ["once1","on1","on2"]  — once fires once and doesn't skip the next listener
console.log((() => { const e = new EventEmitter(), log = []; const un = e.on('a', () => log.push(1)); un(); return [e.emit('a'), log] })()); // [false,[]]  — unsubscribe function
