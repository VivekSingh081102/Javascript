# Module 9: Exercises

1. **Chain Lookup:** Write `getChainLength(obj)` that returns how many prototype hops exist above `obj` until `null`.
2. **Custom `instanceof`:** Write `myInstanceOf(obj, Constructor)` without using the `instanceof` operator.
3. **Constructor Inheritance:** Create a `Vehicle(speed)` constructor and a `Car(speed, brand)` constructor inheriting `Vehicle.prototype.move()`.
4. **Composition:** Build a `createLogger(prefix)` and `createRunner(name)` using factory composition so a `Task` object can both `.log()` and `.run()`.
