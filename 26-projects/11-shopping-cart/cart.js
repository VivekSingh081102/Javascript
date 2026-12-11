// Project 11: Shopping Cart Engine (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.ShoppingCart = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const PROMOS = {
    SAVE10: { type: "percent", value: 10 },
    SAVE20: { type: "percent", value: 20 },
    FLAT50: { type: "flat", value: 50 },
  };

  function createCart({ taxRate = 0.1 } = {}) {
    let items = [];
    let promoCode = null;

    return {
      addItem(product, qty = 1) {
        if (qty <= 0) return;
        const existing = items.find((i) => i.id === product.id);
        if (existing) {
          items = items.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i));
        } else {
          items = [...items, { id: product.id, name: product.name, price: product.price, qty }];
        }
      },
      updateQty(id, qty) {
        if (qty <= 0) items = items.filter((i) => i.id !== id);
        else items = items.map((i) => (i.id === id ? { ...i, qty } : i));
      },
      applyPromo(code) {
        const norm = String(code ?? "").trim().toUpperCase();
        if (!PROMOS[norm]) throw new Error(`Invalid promo code: ${code}`);
        promoCode = norm;
      },
      getSummary() {
        const subtotalCents = items.reduce((sum, i) => sum + Math.round(i.price * 100) * i.qty, 0);
        let discountCents = 0;
        if (promoCode && PROMOS[promoCode]) {
          const p = PROMOS[promoCode];
          discountCents =
            p.type === "percent"
              ? Math.round((subtotalCents * p.value) / 100)
              : Math.min(subtotalCents, Math.round(p.value * 100));
        }
        const taxableCents = subtotalCents - discountCents;
        const taxCents = Math.round(taxableCents * taxRate);
        const totalCents = taxableCents + taxCents;
        return {
          items: items.map((i) => ({ ...i })),
          subtotal: subtotalCents / 100,
          discount: discountCents / 100,
          tax: taxCents / 100,
          total: totalCents / 100,
        };
      },
    };
  }

  return { createCart };
});
