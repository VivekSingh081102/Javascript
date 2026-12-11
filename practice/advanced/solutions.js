// Practice — Advanced Solutions (Modules 17–25)
// Environment: Node.js
"use strict";

// 1. Minimal EventEmitter
function createEventEmitter() {
  const listeners = new Map();
  return {
    on(event, fn) {
      if (!listeners.has(event)) listeners.set(event, new Set());
      listeners.get(event).add(fn);
      return () => this.off(event, fn);
    },
    once(event, fn) {
      const wrapper = (...args) => {
        this.off(event, wrapper);
        fn(...args);
      };
      return this.on(event, wrapper);
    },
    off(event, fn) {
      listeners.get(event)?.delete(fn);
    },
    emit(event, ...args) {
      for (const fn of [...(listeners.get(event) ?? [])]) fn(...args);
    },
  };
}

// 2. Sliding-Window Rate Limiter
function createRateLimiter(maxCalls, windowMs, now = () => Date.now()) {
  const timestamps = [];
  return function allow() {
    const t = now();
    while (timestamps.length > 0 && t - timestamps[0] >= windowMs) {
      timestamps.shift();
    }
    if (timestamps.length >= maxCalls) return false;
    timestamps.push(t);
    return true;
  };
}

// 3. Topological Sort with Cycle Detection
function topologicalSort(graph) {
  const state = new Map(); // 0/undefined = unvisited, 1 = visiting, 2 = visited
  const order = [];

  function visit(node) {
    const s = state.get(node);
    if (s === 1) throw new Error(`Circular dependency detected at "${node}"`);
    if (s === 2) return;
    state.set(node, 1);
    for (const dep of graph[node] ?? []) visit(dep);
    state.set(node, 2);
    order.push(node);
  }

  for (const node of Object.keys(graph)) visit(node);
  return order;
}

// 4. Proxy-based Reactive State
function reactiveState(initial, onChange) {
  return new Proxy({ ...initial }, {
    set(target, prop, value) {
      const old = target[prop];
      if (!Object.is(old, value)) {
        target[prop] = value;
        onChange(prop, value, old);
      }
      return true;
    },
  });
}

const ee = createEventEmitter();
ee.once("ready", (v) => console.log("1. emitter once:", v));
ee.emit("ready", "v1");
ee.emit("ready", "v2");

let t = 0;
const allow = createRateLimiter(2, 1000, () => t);
console.log("2. rateLimiter:", allow(), allow(), allow());

console.log("3. topologicalSort:", topologicalSort({ app: ["auth", "ui"], auth: ["db"], ui: [], db: [] }));

const state = reactiveState({ count: 0 }, (k, n, o) => console.log(`4. reactive: ${k} ${o} -> ${n}`));
state.count = 0; // no log
state.count = 1; // logs

// Expected Output:
// 1. emitter once: v1
// 2. rateLimiter: true true false
// 3. topologicalSort: [ 'db', 'auth', 'ui', 'app' ]
// 4. reactive: count 0 -> 1
