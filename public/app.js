import {
  createRound,
  nextQuestion,
  ROUND_LENGTH,
  submitAnswer,
} from "./game.js";

const play = document.querySelector("#play");
const count = document.querySelector("#question-count");
const score = document.querySelector("#score");
const progress = document.querySelector("#progress");
const equation = document.querySelector("#equation");
const buttons = [...document.querySelectorAll(".choice")];
const feedback = document.querySelector("#feedback");
const next = document.querySelector("#next");
const nextLabel = document.querySelector("#next-label");
const results = document.querySelector("#results");
const resultsHeading = document.querySelector("#results-heading");
const resultScore = document.querySelector("#result-score");
const keyboardTip = document.querySelector("#keyboard-tip");

let round = createRound();
progress.max = ROUND_LENGTH;

function renderQuestion() {
  const question = round.questions[round.index];
  count.textContent = `Question ${round.index + 1} of ${ROUND_LENGTH}`;
  score.textContent = round.score;
  progress.value = round.index;
  equation.textContent = `${question.left} + ${question.right} = ?`;
  buttons.forEach((button, index) => {
    button.querySelector(".answer").textContent = question.choices[index];
    button.removeAttribute("aria-disabled");
    delete button.dataset.state;
  });
  delete feedback.dataset.state;
  feedback.textContent = "Choose the correct answer.";
  next.disabled = true;
  nextLabel.textContent =
    round.index + 1 === ROUND_LENGTH ? "See results" : "Next question";
}

function choose(index) {
  const question = round.questions[round.index];
  if (!question) return;

  const updated = submitAnswer(round, question.choices[index]);
  if (updated === round) return;
  round = updated;

  const correct = round.selection === question.answer;
  score.textContent = round.score;
  progress.value = round.index + 1;
  feedback.dataset.state = correct ? "correct" : "incorrect";
  feedback.textContent = correct
    ? "Correct! Nicely done."
    : `Not quite. The answer is ${question.answer}.`;

  buttons.forEach((button, index) => {
    const choice = question.choices[index];
    button.setAttribute("aria-disabled", "true");
    if (choice === question.answer) button.dataset.state = "correct";
    else if (choice === round.selection) button.dataset.state = "incorrect";
  });

  next.disabled = false;
  next.focus({ preventScroll: true });
}

buttons.forEach((button, index) =>
  button.addEventListener("click", () => choose(index)),
);

document.addEventListener("keydown", (event) => {
  if (
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.repeat
  )
    return;
  if (/^[1-4]$/.test(event.key)) choose(Number(event.key) - 1);
});

next.addEventListener("click", () => {
  round = nextQuestion(round);

  if (round.index === ROUND_LENGTH) {
    play.hidden = true;
    keyboardTip.hidden = true;
    results.hidden = false;
    resultScore.textContent = `You got ${round.score} out of ${ROUND_LENGTH} correct.`;
    resultsHeading.focus();
    return;
  }

  renderQuestion();
  equation.focus({ preventScroll: true });
});

document.querySelector("#replay").addEventListener("click", () => {
  round = createRound();
  results.hidden = true;
  play.hidden = false;
  keyboardTip.hidden = false;
  renderQuestion();
  equation.focus({ preventScroll: true });
});

renderQuestion();
