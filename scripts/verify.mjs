// Verification script for all Node.js runnable JavaScript files in the curriculum.
// Usage: node scripts/verify.mjs

import { readdirSync, statSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = process.cwd();
const IGNORE_DIRS = new Set([".git", "node_modules", "scripts"]);
const BROWSER_ONLY_MARKERS = [
  "// ENVIRONMENT: Browser",
  "/* ENVIRONMENT: Browser",
  "document.",
  "window.",
  "localStorage",
  "sessionStorage",
  "navigator.",
];

function collectJsFiles(dir, results = []) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const fullPath = join(dir, entry);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      collectJsFiles(fullPath, results);
    } else if (
      (entry.endsWith(".js") || entry.endsWith(".mjs") || entry.endsWith(".cjs")) &&
      !entry.endsWith(".test.js")
    ) {
      results.push(fullPath);
    }
  }
  return results;
}

function isBrowserOnly(filePath, content) {
  if (/environment:\s*browser/i.test(content)) return true;
  if (filePath.includes("13-dom-manipulation") || filePath.includes("14-browser-events") || filePath.includes("15-browser-apis")) {
    return !/environment:\s*node\.js/i.test(content);
  }
  return false;
}

const files = collectJsFiles(ROOT).sort();
let passed = 0;
let skippedBrowser = 0;
const failures = [];

for (const file of files) {
  const rel = relative(ROOT, file);
  const content = readFileSync(file, "utf8");

  if (isBrowserOnly(rel, content)) {
    skippedBrowser++;
    continue;
  }

  // Skip interactive CLI files or intentional error demos only if explicitly marked
  if (content.includes("INTERACTIVE_STDIN") || content.includes("SERVER_DAEMON")) {
    skippedBrowser++;
    continue;
  }

  const result = spawnSync(process.execPath, [file], {
    cwd: ROOT,
    encoding: "utf8",
    timeout: 8000,
  });

  if (result.status !== 0) {
    failures.push({
      file: rel,
      status: result.status,
      stderr: (result.stderr || result.stdout || "").trim(),
    });
  } else {
    passed++;
  }
}

console.log(`Verified Node.js files: ${passed} passed, ${skippedBrowser} browser/interactive skipped, ${failures.length} failed.`);

if (failures.length > 0) {
  console.error("\nFailures:");
  for (const f of failures) {
    console.error(`- ${f.file} (exit ${f.status}):\n${f.stderr}\n`);
  }
  process.exit(1);
}
