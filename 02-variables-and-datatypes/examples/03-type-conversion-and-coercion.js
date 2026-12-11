// Topic: Type Conversion (Explicit) and Type Coercion (Implicit)
// Environment: Node.js
// Preserves & expands legacy 01_Basics_1/4_conversionOperation.js

"use strict";

// 1. Explicit conversion to Number
console.log('Number("33"):', Number("33"));
console.log('Number("33abc"):', Number("33abc"));
console.log("Number(true):", Number(true));
console.log("Number(null):", Number(null));
console.log("Number(undefined):", Number(undefined));
console.log('Number.parseInt("42px", 10):', Number.parseInt("42px", 10));
console.log('Number.parseFloat("3.14rem"):', Number.parseFloat("3.14rem"));

// 2. Explicit conversion to Boolean
console.log("Boolean(1):", Boolean(1));
console.log("Boolean(0):", Boolean(0));
console.log('Boolean(""):', Boolean(""));
console.log('Boolean("Vivek"):', Boolean("Vivek"));

// 3. Explicit conversion to String
const someNumber = 33;
console.log("String(33):", String(someNumber), "| typeof:", typeof String(someNumber));

// 4. Implicit Coercion with + vs -
console.log('"1" + 2:', "1" + 2);
console.log('1 + "2":', 1 + "2");
console.log('"1" + 2 + 2:', "1" + 2 + 2);
console.log('1 + 2 + "2":', 1 + 2 + "2");
console.log('"10" - 3:', "10" - 3);
console.log("+true:", +true);

// Expected Output:
// Number("33"): 33
// Number("33abc"): NaN
// Number(true): 1
// Number(null): 0
// Number(undefined): NaN
// Number.parseInt("42px", 10): 42
// Number.parseFloat("3.14rem"): 3.14
// Boolean(1): true
// Boolean(0): false
// Boolean(""): false
// Boolean("Vivek"): true
// String(33): 33 | typeof: string
// "1" + 2: 12
// 1 + "2": 12
// "1" + 2 + 2: 122
// 1 + 2 + "2": 32
// "10" - 3: 7
// +true: 1
