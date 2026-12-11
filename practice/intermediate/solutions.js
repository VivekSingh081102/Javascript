// Practice — Intermediate Solutions (Modules 8–16)
// Environment: Node.js
"use strict";

function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  return keysA.every((k) => Object.hasOwn(b, k) && deepEqual(a[k], b[k]));
}

function flattenObject(obj, prefix = "", out = {}) {
  for (const [k, v] of Object.entries(obj)) {
    const nextKey = prefix ? `${prefix}.${k}` : k;
    if (v && typeof v === "object" && !Array.isArray(v)) flattenObject(v, nextKey, out);
    else out[nextKey] = v;
  }
  return out;
}

function groupByKey(items, key) {
  return items.reduce((acc, item) => {
    const group = item[key];
    acc[group] ??= [];
    acc[group].push(item);
    return acc;
  }, {});
}

async function asyncPoolMap(items, limit, asyncFn) {
  const results = new Array(items.length);
  let i = 0;
  async function worker() {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await asyncFn(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
  return results;
}

function anagramGroups(words) {
  const map = new Map();
  for (const w of words) {
    const sig = [...w.toLowerCase()].sort().join("");
    if (!map.has(sig)) map.set(sig, []);
    map.get(sig).push(w);
  }
  return [...map.values()];
}

console.log("1. deepEqual:", deepEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }));
console.log("2. flattenObject:", flattenObject({ user: { name: "Vivek", addr: { city: "Jaipur" } } }));
console.log("3. groupByKey:", groupByKey([{ dept: "Eng", n: 1 }, { dept: "HR", n: 2 }], "dept"));
console.log("5. anagramGroups:", anagramGroups(["eat", "tea", "tan", "ate", "nat", "bat"]));
asyncPoolMap([1, 2, 3], 2, async (n) => n * n).then((r) => console.log("4. asyncPoolMap:", r));

// Expected Output:
// 1. deepEqual: true
// 2. flattenObject: { 'user.name': 'Vivek', 'user.addr.city': 'Jaipur' }
// 3. groupByKey: { Eng: [ { dept: 'Eng', n: 1 } ], HR: [ { dept: 'HR', n: 2 } ] }
// 5. anagramGroups: [ [ 'eat', 'tea', 'ate' ], [ 'tan', 'nat' ], [ 'bat' ] ]
// 4. asyncPoolMap: [ 1, 4, 9 ]
