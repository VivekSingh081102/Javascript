// Module under test: Order & Pricing Utilities
// Environment: Node.js

"use strict";

function calculateDiscountedPrice(price, discountPercent) {
  if (typeof price !== "number" || price < 0) {
    throw new RangeError("Price must be a non-negative number");
  }
  if (typeof discountPercent !== "number" || discountPercent < 0 || discountPercent > 100) {
    throw new RangeError("Discount must be between 0 and 100");
  }
  return Number((price * (1 - discountPercent / 100)).toFixed(2));
}

async function submitOrder(order, paymentGateway) {
  if (!order?.items?.length) {
    throw new Error("Order must contain at least one item");
  }
  const total = order.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const receipt = await paymentGateway.charge(total);
  return { status: "confirmed", total, receiptId: receipt.id };
}

module.exports = { calculateDiscountedPrice, submitOrder };
