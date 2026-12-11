# Module 4: Exercises

1. **Guard Clauses:** Refactor this nested `if` pyramid into clean guard clauses:
   ```javascript
   function canDownload(user, file) {
     if (user) {
       if (user.isActive) {
         if (file && file.sizeMB <= 50) {
           return true;
         }
       }
     }
     return false;
   }
   ```
2. **Switch Fall-Through:** Write `getQuarter(monthNumber)` (1–12) using grouped `switch` cases returning `"Q1"`, `"Q2"`, `"Q3"`, `"Q4"`, or `"Invalid month"`.
3. **FizzBuzz (Loops + Conditionals):** Return an array of strings/numbers for `1..15` replacing multiples of 3 with `"Fizz"`, 5 with `"Buzz"`, and both with `"FizzBuzz"`.
4. **Object Filtering with `for...of`:** Given `{ apples: 4, oranges: 0, bananas: 7, pears: 0 }`, build an array of fruit names with stock `> 0`.
5. **Labeled Loop:** Search a 2D matrix for the first negative number and return `{ row, col, value }` (or `null`) using a labeled `break`.
