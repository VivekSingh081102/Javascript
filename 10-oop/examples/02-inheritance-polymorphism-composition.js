// Topic: Inheritance (extends, super), Method Overriding, Polymorphism, Composition
// Environment: Node.js
// Preserves & expands legacy 02_Basics_2/18_Prototypes_Classes.js (Person & Teacher)

"use strict";

// 1. Inheritance & Method Overriding
class Person {
  constructor(username) {
    this.username = username;
  }

  logMe() {
    return `USERNAME is ${this.username}`;
  }

  describe() {
    return `Person(${this.username})`;
  }
}

class Teacher extends Person {
  constructor(username, email) {
    super(username); // Must precede `this`
    this.email = email;
  }

  addCourse(courseName) {
    return `Course "${courseName}" added by ${this.username}`;
  }

  // Method overriding + calling super.describe()
  describe() {
    return `${super.describe()} -> Instructor <${this.email}>`;
  }
}

const teacher = new Teacher("Vivek", "vivek@example.com");
console.log(teacher.addCourse("JS Mastery"));
console.log(teacher.logMe());
console.log(teacher.describe());
console.log("teacher instanceof Teacher:", teacher instanceof Teacher);
console.log("teacher instanceof Person:", teacher instanceof Person);

// 2. Polymorphism: uniform interface across different shape classes
class Circle {
  constructor(radius) {
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius ** 2;
  }
}

class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }
  area() {
    return this.width * this.height;
  }
}

const shapes = [new Circle(2), new Rectangle(4, 5)];
const totalArea = shapes.reduce((sum, shape) => sum + shape.area(), 0);
console.log("Polymorphic total area:", totalArea.toFixed(2));

// 3. Composition: injecting behavior instead of subclassing
class NotificationService {
  constructor(channel) {
    this.channel = channel; // Strategy/dependency injected
  }
  notify(user, message) {
    return this.channel.send(user, message);
  }
}

const emailChannel = { send: (u, m) => `Email to ${u}: ${m}` };
const smsChannel = { send: (u, m) => `SMS to ${u}: ${m}` };

console.log(new NotificationService(emailChannel).notify("Vivek", "Welcome!"));
console.log(new NotificationService(smsChannel).notify("Vivek", "OTP: 9981"));

// Expected Output:
// Course "JS Mastery" added by Vivek
// USERNAME is Vivek
// Person(Vivek) -> Instructor <vivek@example.com>
// teacher instanceof Teacher: true
// teacher instanceof Person: true
// Polymorphic total area: 32.57
// Email to Vivek: Welcome!
// SMS to Vivek: OTP: 9981
