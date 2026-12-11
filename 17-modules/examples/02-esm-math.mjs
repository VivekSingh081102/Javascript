// Topic: ES Module Named + Default Exports & Live Bindings
// Environment: Node.js (.mjs)

export let counter = 0;

export function increment() {
  counter += 1;
  return counter;
}

export function multiply(a, b) {
  return a * b;
}

export default function formatResult(label, value) {
  return `[ESM] ${label}: ${value}`;
}
