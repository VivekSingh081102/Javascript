"use strict"; // Treat all JS code as newer version

// -------------------------------------------------------------
// PROMISES IN JAVASCRIPT
// -------------------------------------------------------------

// A Promise represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
// It can be in one of three states:
// 1. Pending: Initial state, neither fulfilled nor rejected.
// 2. Fulfilled: Operation completed successfully.
// 3. Rejected: Operation failed.

const promiseOne = new Promise(function(resolve, reject){
    // Do an async task, e.g., DB calls, cryptography, network calls
    setTimeout(function(){
        console.log("Async task is completed");
        resolve(); // Connects to the .then()
    }, 1000);
});

// Consuming the promise
promiseOne.then(function(){
    console.log("Promise consumed successfully");
});


// PROMISE TWO (Without holding in a variable)
new Promise(function(resolve, reject){
    setTimeout(function(){
        console.log("Async task 2");
        resolve();
    }, 1000);
}).then(function(){
    console.log("Async task 2 resolved");
});


// PROMISE THREE (Passing data through resolve)
const promiseThree = new Promise(function(resolve, reject){
    setTimeout(function(){
        // Passing an object through resolve to pass it to .then()
        resolve({username: "Vivek", email: "vivek@example.com"});
    }, 1000);
});

promiseThree.then(function(user){
    console.log(user);
    console.log(`Username is ${user.username}`);
});


// PROMISE FOUR (Chaining then/catch/finally)
const promiseFour = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = false; // Toggle to true to see the rejection
        if (!error) {
            resolve({username: "vivek_dev", password: "123"});
        } else {
            // Rejections must be caught with .catch()
            reject('ERROR: Something went wrong');
        }
    }, 1000);
});

promiseFour
.then((user) => {
    console.log(user);
    return user.username; // This passes to the next .then()
})
.then((username) => {
    console.log("Chained username:", username);
})
.catch((error) => {
    console.log(error);
})
.finally(() => {
    console.log("The promise is either resolved or rejected");
});



// -------------------------------------------------------------
// ASYNC / AWAIT
// -------------------------------------------------------------
// Async/Await provides a cleaner syntax to work with Promises, avoiding "then" chains.
// An async function inherently returns a promise.

const promiseFive = new Promise(function(resolve, reject){
    setTimeout(function(){
        let error = true; // Toggle for testing
        if (!error) {
            resolve({username: "javascript_master", password: "123"});
        } else {
            reject('ERROR: JS went wrong');
        }
    }, 1000);
});

// We must wrap await in try/catch to handle rejections gracefully
async function consumePromiseFive(){
    try {
        const response = await promiseFive;
        console.log("Async/Await resolved:", response);
    } catch (error) {
        console.log("Async/Await caught error:", error);
    }
}
consumePromiseFive();


// -------------------------------------------------------------
// FETCH API
// -------------------------------------------------------------
// The fetch API provides a more powerful and flexible feature set for fetching resources.
// It returns a Promise.

// USING PROMISES AND THEN()
// fetch('https://jsonplaceholder.typicode.com/users')
// .then((response) => {
//     return response.json(); // .json() returns a promise!
// })
// .then((data) => {
//     console.log(data);
// })
// .catch((error) => {
//     console.log("Fetch Error", error);
// });

// USING ASYNC/AWAIT
async function getAllUsers(){
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        // Fetch requires us to parse the response to JSON
        const data = await response.json(); 
        console.log(data.length, "users fetched.");
    } catch (error) {
        console.log("Fetch failed:", error);
    }
}

getAllUsers();
