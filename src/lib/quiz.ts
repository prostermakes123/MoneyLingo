import type { Question } from "@/content/schema";

export type Quiz = { queue: Question[]; total: number; turn: number; firstTry: number };

export const PASS_PERCENT = 80;

export const startQuiz = (questions: Question[]): Quiz => ({
  queue: questions,
  total: questions.length,
  turn: 0,
  firstTry: 0,
});

/** With `repeatMissed`, a missed question goes to the back and returns until it's answered correctly. */
export function answer(quiz: Quiz, correct: boolean, repeatMissed: boolean): Quiz {
  const [asked, ...rest] = quiz.queue;
  return {
    ...quiz,
    queue: correct || !repeatMissed ? rest : [...rest, asked],
    turn: quiz.turn + 1,
    // Repeats only start once every question has been asked once.
    firstTry: quiz.firstTry + (correct && quiz.turn < quiz.total ? 1 : 0),
  };
}

export const percent = (quiz: Quiz) => Math.round((quiz.firstTry / quiz.total) * 100);
