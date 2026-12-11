# Module 14: Solutions

```javascript
// 1. Keyboard shortcut
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    document.getElementById("search")?.focus();
  }
});

// 2. One-time listener
button.addEventListener("click", () => console.log("Runs once"), { once: true });

// 3. Accordion delegation
document.getElementById("faq").addEventListener("click", (e) => {
  const btn = e.target.closest(".question");
  if (!btn) return;
  btn.closest(".faq-item")?.classList.toggle("open");
});

// 4. Throttle
function throttle(fn, limitMs) {
  let inCooldown = false;
  return function (...args) {
    if (inCooldown) return;
    fn.apply(this, args);
    inCooldown = true;
    setTimeout(() => { inCooldown = false; }, limitMs);
  };
}
```
