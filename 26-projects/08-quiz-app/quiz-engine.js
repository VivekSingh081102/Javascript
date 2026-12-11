// Project 08: Quiz Engine (Environment: Node.js & Browser)
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.QuizEngine = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  function createQuiz(questions) {
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Quiz requires at least one question");
    }
    let index = 0;
    let score = 0;
    const history = [];

    return {
      currentQuestion: () => (index < questions.length ? questions[index] : null),
      isFinished: () => index >= questions.length,
      answer(selectedIndex) {
        if (index >= questions.length) return { finished: true };
        const q = questions[index];
        const correct = selectedIndex === q.answerIndex;
        if (correct) score++;
        history.push({ prompt: q.prompt, selectedIndex, answerIndex: q.answerIndex, correct });
        index++;
        return { correct, correctAnswerIndex: q.answerIndex, finished: index >= questions.length };
      },
      getResults() {
        return {
          score,
          total: questions.length,
          percentage: Math.round((score / questions.length) * 100),
          history: [...history],
        };
      },
    };
  }

  return { createQuiz };
});
