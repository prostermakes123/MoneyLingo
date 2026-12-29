"use client";

import Link from "next/link";
import { useState } from "react";
import { Penny } from "@/components/penny";
import { ProgressBar } from "@/components/progress-bar";
import { QuestionCard } from "@/components/question-card";
import { sampleQuestions } from "@/content/samples";
import { answer, startQuiz } from "@/lib/quiz";

export function TryQuestions() {
  const [quiz, setQuiz] = useState(() => startQuiz(sampleQuestions));
  const [replayed, setReplayed] = useState(false);

  return (
    <div className="card">
      <div className="px-5 pt-5 sm:px-8 sm:pt-7">
        <ProgressBar label="Questions answered correctly" value={quiz.total - quiz.queue.length} max={quiz.total} />
      </div>
      {quiz.queue.length > 0 ? (
        <QuestionCard
          key={quiz.turn}
          question={quiz.queue[0]}
          autoFocus={replayed || quiz.turn > 0}
          onContinue={(correct) => setQuiz(answer(quiz, correct, true))}
        />
      ) : (
        <div role="status" className="flex flex-col items-center p-8 text-center">
          <Penny className="size-28" />
          <h3
            ref={(el) => el?.focus({ preventScroll: true })}
            tabIndex={-1}
            className="mt-4 text-2xl outline-none"
          >
            You got all {quiz.total}
          </h3>
          <p className="mt-2 max-w-sm text-muted">
            Every lesson works like this: a short idea, then questions that tell you why.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/learn" className="btn btn-primary">Start learning</Link>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                setQuiz(startQuiz(sampleQuestions));
                setReplayed(true);
              }}
            >
              Go again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
