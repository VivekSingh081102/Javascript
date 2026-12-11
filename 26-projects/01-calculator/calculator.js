// Project 01: Calculator State Engine (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.CalculatorEngine = factory();
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createInitialState() {
    return {
      display: "0",
      previousValue: null,
      operator: null,
      waitingForOperand: false,
    };
  }

  function compute(a, b, op) {
    switch (op) {
      case "+": return Number((a + b).toFixed(10));
      case "-": return Number((a - b).toFixed(10));
      case "*": return Number((a * b).toFixed(10));
      case "/":
        if (b === 0) throw new RangeError("Division by 0");
        return Number((a / b).toFixed(10));
      default: return b;
    }
  }

  function inputDigit(state, digit) {
    if (state.display.startsWith("Error")) {
      return { ...createInitialState(), display: String(digit) };
    }
    if (state.waitingForOperand) {
      return { ...state, display: String(digit), waitingForOperand: false };
    }
    const nextDisplay = state.display === "0" ? String(digit) : state.display + digit;
    return { ...state, display: nextDisplay };
  }

  function inputDecimal(state) {
    if (state.waitingForOperand || state.display.startsWith("Error")) {
      return { ...state, display: "0.", waitingForOperand: false };
    }
    if (state.display.includes(".")) return state;
    return { ...state, display: state.display + "." };
  }

  function chooseOperator(state, nextOp) {
    if (state.display.startsWith("Error")) return state;
    const currentVal = Number(state.display);
    if (state.previousValue !== null && state.operator && !state.waitingForOperand) {
      try {
        const result = compute(state.previousValue, currentVal, state.operator);
        return {
          display: String(result),
          previousValue: result,
          operator: nextOp,
          waitingForOperand: true,
        };
      } catch (err) {
        return { ...createInitialState(), display: `Error: ${err.message}` };
      }
    }
    return {
      ...state,
      previousValue: currentVal,
      operator: nextOp,
      waitingForOperand: true,
    };
  }

  function evaluate(state) {
    if (state.operator === null || state.previousValue === null) return state;
    try {
      const result = compute(state.previousValue, Number(state.display), state.operator);
      return {
        display: String(result),
        previousValue: null,
        operator: null,
        waitingForOperand: true,
      };
    } catch (err) {
      return { ...createInitialState(), display: `Error: ${err.message}` };
    }
  }

  function backspace(state) {
    if (state.waitingForOperand || state.display.startsWith("Error")) return state;
    const next = state.display.length > 1 ? state.display.slice(0, -1) : "0";
    return { ...state, display: next };
  }

  return {
    createInitialState,
    inputDigit,
    inputDecimal,
    chooseOperator,
    evaluate,
    backspace,
  };
});
