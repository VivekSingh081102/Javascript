# Module 1: Solutions

1. `alert` is a Browser Object Model (BOM) Web API provided by the browser host (`window.alert`), not part of the ECMAScript specification. Node.js uses V8 without browser UI APIs, so `alert` is undefined.
2. Without `defer`, the HTML parser pauses while downloading and executing `app.js`, slowing rendering and causing DOM queries inside `<head>` to fail because `<body>` hasn't been parsed yet. `defer` downloads in parallel and executes in order after parsing completes.
3. Because of Automatic Semicolon Insertion (ASI), JavaScript inserts a semicolon right after `return` when followed by a newline. Fix by putting `[1, 2, 3]` on the same line as `return`.
4. - `x = 5`: Expression (assignment evaluates to `5`)
   - `if (x > 0) {}`: Statement
   - `x > 0 ? "pos" : "neg"`: Expression
   - `for (let i = 0; i < 3; i++) {}`: Statement
   - `Math.max(4, 9)`: Expression
5. See executable solution in [`solutions.js`](./solutions.js).
