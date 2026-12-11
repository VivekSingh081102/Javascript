// Project 06: Digital Clock Formatter (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.DigitalClock = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function formatClock(date, { hour12 = false } = {}) {
    const rawHours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const seconds = String(date.getSeconds()).padStart(2, "0");

    let hoursStr;
    let suffix = "";
    if (hour12) {
      suffix = rawHours >= 12 ? " PM" : " AM";
      const h12 = rawHours % 12 || 12;
      hoursStr = String(h12).padStart(2, "0");
    } else {
      hoursStr = String(rawHours).padStart(2, "0");
    }

    const dateStr = date.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    return { time: `${hoursStr}:${minutes}:${seconds}${suffix}`, date: dateStr };
  }

  return { formatClock };
});
