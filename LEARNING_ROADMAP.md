# JavaScript Learning Roadmap & Completion Checklist

Follow this structured progression from Beginner → Intermediate → Advanced → Professional JavaScript Engineer. Do not skip prerequisites—later modules depend directly on earlier mental models.

---

## Dependency Graph Overview

```text
[01 Fundamentals] ─► [02 Variables & Types] ─► [03 Operators] ─► [04 Conditionals & Loops]
                                                                            │
[07 Strings] ◄─── [06 Arrays] ◄─── [05 Functions & Closures] ◄──────────────┘
                       │                    │
                       ▼                    ▼
                 [08 Objects] ────► [09 Prototypes] ────► [10 OOP / Classes]
                       │                    │
                       ▼                    ▼
          [11 Execution Context & Internals] ─► [12 Async JS & Event Loop]
                       │                                │
         ┌─────────────┴──────────────┐                 ▼
         ▼                            ▼        [23 Networking & APIs]
[13 DOM] ─► [14 Events] ─► [15 Browser APIs]            │
         │                                              ▼
         └────► [16 ES6+] ─► [17 Modules] ─► [18 Errors] ─► [22 Node.js]
                                                              │
[19 Regex] + [20 Collections/Generators] + [21 FP] ───────────┴─► [24 Advanced JS] ─► [25 Testing] ─► [26 Projects]
```

---

## Stage 1: Beginner (Core Language Fluency)
**Goal:** Read and write clear, bug-free JavaScript scripts using core types, control flow, functions, arrays, strings, and objects.

- [x] **Module 01:** JavaScript Fundamentals (`01-fundamentals/`)
- [x] **Module 02:** Variables and Data Types (`02-variables-and-datatypes/`) — *Depends on 01*
- [x] **Module 03:** Operators (`03-operators/`) — *Depends on 02*
- [x] **Module 04:** Conditionals and Loops (`04-conditionals-and-loops/`) — *Depends on 02, 03*
- [x] **Module 05:** Functions & Closures Basics (`05-functions/`) — *Depends on 04*
- [x] **Module 06:** Arrays (`06-arrays/`) — *Depends on 04, 05*
- [x] **Module 07:** Strings (`07-strings/`) — *Depends on 02, 06*
- [x] **Module 08:** Objects (`08-objects/`) — *Depends on 05, 06*
- [x] **Practice:** Complete `practice/beginner/` + Projects 01, 02, 06

---

## Stage 2: Intermediate (OOP, Async, Browser & Modern JS)
**Goal:** Understand how JavaScript works under the hood, master async programming, build interactive browser UIs, and organize modular code.

- [x] **Module 09:** Advanced Objects & Prototypes (`09-prototypes/`) — *Depends on 08*
- [x] **Module 10:** OOP in JavaScript (`10-oop/`) — *Depends on 09*
- [x] **Module 11:** Execution Context & Internals (`11-execution-context/`) — *Depends on 05, 08, 09*
- [x] **Module 12:** Asynchronous JavaScript (`12-asynchronous-javascript/`) — *Depends on 05, 11*
- [x] **Module 13:** DOM Manipulation (`13-dom-manipulation/`) — *Depends on 06, 08*
- [x] **Module 14:** Browser Events (`14-browser-events/`) — *Depends on 05, 13*
- [x] **Module 15:** Browser APIs & Web Platform (`15-browser-apis/`) — *Depends on 12, 13, 14*
- [x] **Module 16:** ES6+ and Modern JavaScript (`16-modern-javascript/`) — *Depends on 05–12*
- [x] **Module 17:** JavaScript Modules (`17-modules/`) — *Depends on 05, 16*
- [x] **Module 18:** Error Handling and Debugging (`18-error-handling/`) — *Depends on 10, 12*
- [x] **Practice:** Complete `practice/intermediate/` + Projects 03–05, 07–12

---

## Stage 3: Advanced (Depth, Node.js & API Engineering)
**Goal:** Write declarative functional pipelines, custom iterators/generators, regex validators, and backend Node.js services & REST clients.

- [x] **Module 19:** Regular Expressions (`19-regular-expressions/`) — *Depends on 07*
- [x] **Module 20:** Collections and Iteration (`20-collections-and-iterators/`) — *Depends on 06, 08, 16*
- [x] **Module 21:** Functional Programming (`21-functional-programming/`) — *Depends on 05, 06, 08*
- [x] **Module 22:** Node.js Fundamentals (`22-nodejs/`) — *Depends on 12, 17, 18, 20*
- [x] **Module 23:** JavaScript Networking & APIs (`23-networking-and-apis/`) — *Depends on 12, 15, 22*
- [x] **Practice:** Projects 13, 14, 15

---

## Stage 4: Professional JavaScript Engineer
**Goal:** Master senior-level internals, polyfills, concurrency, design patterns, SOLID architecture, security, testing, and full-stack delivery.

- [x] **Module 24:** Advanced JavaScript Concepts (`24-advanced-javascript/`) — *Depends on 09–12, 20, 21*
- [x] **Module 25:** Testing and Code Quality (`25-testing-and-code-quality/`) — *Depends on 17, 18, 22*
- [x] **Module 26:** Complete Full-Stack CRUD Application (Project 16) + `practice/advanced/`
- [x] **Career Readiness:** Review [`INTERVIEW_PREPARATION.md`](./INTERVIEW_PREPARATION.md)
