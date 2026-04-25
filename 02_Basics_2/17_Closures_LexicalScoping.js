"use strict";

// -------------------------------------------------------------
// LEXICAL SCOPING
// -------------------------------------------------------------
// Lexical scoping describes how a parser resolves variable names when functions are nested.
// The word lexical refers to the fact that lexical scoping uses the location where a variable 
// is declared within the source code to determine where that variable is available. 

function outer(){
    let username = "Vivek";
    
    // inner function has access to variables of outer function due to lexical scope
    function inner(){
        let secret = "my123secret";
        console.log("inner() accessing outer var:", username);
    }
    
    function innerTwo(){
        console.log("innerTwo() accessing outer var:", username);
        // console.log(secret); // error because secret is only defined in inner()
    }
    
    inner();
    innerTwo();
    // console.log(secret); // Error: outer cannot access inner scope
}

// outer();


// -------------------------------------------------------------
// CLOSURES
// -------------------------------------------------------------
// A closure is the combination of a function bundled together (enclosed) with references 
// to its surrounding state (the lexical environment). In other words, a closure gives you 
// access to an outer function's scope from an inner function.

function makeFunc() {
    const name = "Mozilla";
    
    function displayName() {
        console.log(name);
    }
    
    // Instead of executing, we are returning the reference of the function
    return displayName;
}

// The returned function forms a closure. It remembers the environment in which it was created,
// specifically the variable 'name'.
const myFunc = makeFunc();
// When myFunc is called, it still has access to the variable name from makeFunc()
myFunc();


// -------------------------------------------------------------
// PRACTICAL CLOSURE EXAMPLE
// -------------------------------------------------------------
// Closures are often used to create private variables or functions.

function buildCounter(){
    let count = 0; // Private variable
    
    return {
        increment: function(){
            count++;
            return count;
        },
        decrement: function(){
            count--;
            return count;
        },
        getCount: function(){
            return count;
        }
    }
}

const myCounter = buildCounter();
console.log(myCounter.getCount()); // 0
console.log(myCounter.increment()); // 1
console.log(myCounter.increment()); // 2
console.log(myCounter.decrement()); // 1
// console.log(myCounter.count); // undefined (it's not publicly accessible)


// -------------------------------------------------------------
// CLOSURE IN A LOOP (INTERVIEW QUESTION)
// -------------------------------------------------------------
// Why let is important in loops with functions:
// If we use var, 'i' is scoped to the function, and the setTimeout will print the final value of 'i'.
// With let, a new scope is created for every iteration of the loop.

// Uncomment to see difference:
// function loopScopeError(){
//     for(var i = 1; i <= 3; i++){
//         setTimeout(function(){
//             console.log("Var Loop:", i); // Wait 1 sec, prints 4, 4, 4
//         }, 1000);
//     }
// }
// loopScopeError();

// function loopScopeFixed(){
//     for(let i = 1; i <= 3; i++){
//         setTimeout(function(){
//             console.log("Let Loop:", i); // Wait 1 sec, prints 1, 2, 3
//         }, 1000);
//     }
// }
// loopScopeFixed();
