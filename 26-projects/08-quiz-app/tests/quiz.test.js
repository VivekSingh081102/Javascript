"use strict";
const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const { createQuiz } = require("../quiz-engine.js");

describe("Project 08: Quiz Engine", () => {
  it("tracks score and percentage accurately", () => {
    const quiz = createQuiz([
      { prompt: "Q1", options: ["A", "B"], answerIndex: 0 },
      { prompt: "Q2", options: ["A", "B"], answerIndex: 1 },
      { prompt: "Q3", options: ["A", "B"], answerIndex: 0 },
    ]);
    assert.strictEqual(quiz.answer(0).correct, true);
    assert.strictEqual(quiz.answer(0).correct, false);
    assert.strictEqual(quiz.answer(0).finished, true);
    const res = quiz.getResults();
    assert.deepStrictEqual({ score: res.score, total: res.total, percentage: res.percentage }, {
      score: 2,
      total: 3,
      percentage: 67,
    });
  });
});
