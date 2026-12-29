import assert from "node:assert/strict";
import test from "node:test";
import {
  createRound,
  nextQuestion,
  ROUND_LENGTH,
  submitAnswer,
} from "../public/game.js";

test("generates a round of ten distinct single-digit sums with four possible answers each", () => {
  for (const random of [() => 0, () => 0.5, () => 0.999]) {
    const { questions } = createRound(random);
    assert.equal(questions.length, 10);
    assert.equal(
      new Set(questions.map(({ left, right }) => `${left}+${right}`)).size,
      10,
    );
    for (const { left, right, answer, choices } of questions) {
      assert.ok(left >= 1 && left <= 9 && right >= 1 && right <= 9);
      assert.equal(answer, left + right);
      assert.equal(choices.length, 4);
      assert.equal(new Set(choices).size, 4);
      assert.ok(choices.includes(answer));
      assert.ok(choices.every((choice) => choice >= 2 && choice <= 18));
    }
  }
});

test("counts only the first answer to each question and only awards points for correct answers", () => {
  const start = createRound();
  const [first, second] = start.questions;
  assert.equal(nextQuestion(start), start);
  assert.equal(submitAnswer(start, 99), start);

  const correct = submitAnswer(start, first.answer);
  assert.equal(correct.score, 1);
  assert.equal(submitAnswer(correct, first.answer), correct);

  const next = nextQuestion(correct);
  assert.equal(next.index, 1);
  assert.equal(next.selection, null);
  const wrongChoice = second.choices.find((choice) => choice !== second.answer);
  const incorrect = submitAnswer(next, wrongChoice);
  assert.equal(incorrect.selection, wrongChoice);
  assert.equal(incorrect.score, 1);
});

test("finishes after the last answer and starts a fresh round at zero", () => {
  let round = createRound();
  for (const { answer } of round.questions) {
    round = nextQuestion(submitAnswer(round, answer));
  }
  assert.equal(round.index, ROUND_LENGTH);
  assert.equal(round.score, ROUND_LENGTH);
  assert.equal(nextQuestion(round), round);
  assert.equal(submitAnswer(round, 10), round);

  const replay = createRound();
  assert.equal(replay.score, 0);
  assert.equal(replay.index, 0);
  assert.equal(replay.selection, null);
});
