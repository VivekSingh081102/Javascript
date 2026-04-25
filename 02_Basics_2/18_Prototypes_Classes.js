"use strict";

// -------------------------------------------------------------
// PROTOTYPES
// -------------------------------------------------------------
// JavaScript is a prototype-based language. When you attempt to access a property or method of an object, 
// JavaScript will first look at the object itself, and if it doesn't find it there, it'll look at the 
// object's prototype, and so on up the prototype chain until it reaches the root (Object.prototype).

let myName = "Vivek     ";

// We want to add a method trueLength to all strings
// console.log(myName.trueLength()); // Doesn't exist by default

// Injecting into the top level Object prototype
Object.prototype.vivek = function(){
    console.log("Vivek is present in all objects");
};

// Injecting directly into String prototype
String.prototype.trueLength = function(){
    console.log(`${this}`); // "this" refers to the caller string
    console.log(`True length is: ${this.trim().length}`);
};

myName.trueLength();
"JavaScript   ".trueLength();

let heroPower = {
    thor: "hammer",
    spiderman: "sling",

    getSpiderPower: function(){
        console.log(`Spidy power is ${this.spiderman}`);
    }
};

// Since Object is the parent of all, injecting something to Object makes it available everywhere
heroPower.vivek();
let myHeroes = ["thor", "spiderman"];
myHeroes.vivek();


// -------------------------------------------------------------
// PROTOTYPAL INHERITANCE (Older syntax)
// -------------------------------------------------------------

const User = {
    name: "chai",
    email: "chai@google.com"
}

const Teacher = {
    makeVideo: true
}

const TeachingSupport = {
    isAvailable: false
}

const TASupport = {
    makeAssignment: 'JS assignment',
    fullTime: true,
    __proto__: TeachingSupport // Inherits from TeachingSupport
}

// Or assigning prototype outside
Teacher.__proto__ = User;

// Modern syntax for inheritance
Object.setPrototypeOf(TeachingSupport, Teacher);


// -------------------------------------------------------------
// ES6 CLASSES AND CONSTRUCTORS
// -------------------------------------------------------------
// Classes in JS are syntactic sugar over the existing prototype-based inheritance.

class UserClass {
    // Constructor is called behind the scenes when 'new' keyword is used
    constructor(username, email, password){
        this.username = username;
        this.email = email;
        this.password = password;
    }

    encryptPassword(){
        return `${this.password}abc`;
    }
    
    changeUsername(){
        return `${this.username.toUpperCase()}`;
    }
}

const userObj = new UserClass("Vivek", "vivek@gmail.com", "123");
console.log(userObj.encryptPassword());
console.log(userObj.changeUsername());

// -------------------------------------------------------------
// INHERITANCE IN CLASSES
// -------------------------------------------------------------

class Person {
    constructor(username){
        this.username = username;
    }
    logMe(){
        console.log(`USERNAME is ${this.username}`);
    }
}

class AdvancedTeacher extends Person {
    constructor(username, email, password){
        // super() calls the constructor of the parent class
        super(username);
        this.email = email;
        this.password = password;
    }
    
    addCourse(){
        console.log(`A new course was added by ${this.username}`);
    }
}

const chai = new AdvancedTeacher("Vivek", "vivek@example.com", "123");
chai.addCourse();
chai.logMe(); // Has access to parent methods

const masalaChai = new Person("masalaChai");
masalaChai.logMe();
// masalaChai.addCourse(); // Error: Parent cannot inherit child methods

// Checking instances
console.log(chai instanceof AdvancedTeacher); // true
console.log(chai instanceof Person); // true
