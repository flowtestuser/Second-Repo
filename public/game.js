export const ROUND_LENGTH = 10;

function shuffle(items, random) {
  for (let index = items.length - 1; index > 0; index--) {
    const swap = Math.floor(random() * (index + 1));
    [items[index], items[swap]] = [items[swap], items[index]];
  }
  return items;
}

export function createRound(random = Math.random) {
  const pairs = [];
  for (let left = 1; left <= 9; left++) {
    for (let right = left; right <= 9; right++) {
      pairs.push([left, right]);
    }
  }

  const questions = shuffle(pairs, random)
    .slice(0, ROUND_LENGTH)
    .map(([left, right]) => {
      const answer = left + right;
      const nearby = [-3, -2, -1, 1, 2, 3]
        .map((offset) => answer + offset)
        .filter((choice) => choice >= 2 && choice <= 18);
      const choices = shuffle(
        [answer, ...shuffle(nearby, random).slice(0, 3)],
        random,
      );
      return { left, right, answer, choices };
    });

  return { questions, index: 0, score: 0, selection: null };
}

export function submitAnswer(round, choice) {
  const question = round.questions[round.index];
  if (
    !question ||
    round.selection !== null ||
    !question.choices.includes(choice)
  ) {
    return round;
  }

  return {
    ...round,
    selection: choice,
    score: round.score + Number(choice === question.answer),
  };
}

export function nextQuestion(round) {
  if (round.selection === null) return round;
  return { ...round, index: round.index + 1, selection: null };
}
