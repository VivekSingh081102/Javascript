// Topic: External Script Loaded with `defer`
// Environment: Browser Only (Loaded by 04-html-script-loading.html)
"use strict";

const externalStatus = document.getElementById("external-status");
if (externalStatus) {
  externalStatus.textContent = "Loaded from external 04-external-helper.js (defer)!";
}
