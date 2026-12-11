# Project 08: Quiz Application

## Problem Statement
Build an interactive multiple-choice JavaScript Quiz Application tracking current question, user answers, score, immediate feedback, final review summary, and restart capability.

## Requirements
- Present one question at a time with options.
- Record selected answer and prevent double-answering the same question.
- Compute final score percentage and question-by-question breakdown.

## Concepts Used
- Arrays & Objects (`Module 6`, `Module 8`)
- Encapsulated state machine (`Module 5`, `Module 10`)
- Event delegation & DOM updates (`Module 13`, `Module 14`)

## Folder Structure
```text
08-quiz-app/
├── README.md
├── quiz-engine.js
├── index.html
└── tests/
    └── quiz.test.js
```

## Expected Output
- Answering 2 of 3 questions correctly produces `{ score: 2, total: 3, percentage: 67 }`.

## Testing Instructions
```bash
node --test 26-projects/08-quiz-app/tests/quiz.test.js
```

## Possible Improvements
- Fetch question banks dynamically, shuffle options, and add a per-question countdown timer.
