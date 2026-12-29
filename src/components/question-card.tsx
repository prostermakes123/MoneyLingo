"use client";

import { Check, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Penny } from "@/components/penny";
import type { Question } from "@/content/schema";

/**
 * One question: pick, check, read why, continue.
 * Give it a new `key` for each question so its state resets.
 */
export function QuestionCard({
  question,
  autoFocus = false,
  onContinue,
}: {
  question: Question;
  autoFocus?: boolean;
  onContinue: (correct: boolean) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const prompt = useRef<HTMLHeadingElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const correct = picked === question.answer;

  // Moving to the next question removes the old one, so keyboard focus has to follow.
  useEffect(() => {
    if (autoFocus) prompt.current?.focus({ preventScroll: true });
  }, [autoFocus]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (picked === null) return;
        if (checked) onContinue(correct);
        else {
          setChecked(true);
          // Checking disables the radios, which would drop keyboard focus.
          button.current?.focus();
        }
      }}
    >
      <div className="p-5 sm:p-8">
        <h3 ref={prompt} tabIndex={-1} id={`${question.id}-prompt`} className="text-xl outline-none sm:text-2xl">
          {question.prompt}
        </h3>
        <div role="radiogroup" aria-labelledby={`${question.id}-prompt`} className="mt-6 grid gap-3 sm:grid-cols-2">
          {question.choices.map((choice, i) => {
            const result = !checked ? undefined : i === question.answer ? "right" : i === picked ? "wrong" : undefined;
            return (
              <label key={choice.text} className="choice" data-result={result}>
                <input
                  type="radio"
                  name={question.id}
                  className="sr-only"
                  checked={picked === i}
                  disabled={checked}
                  onChange={() => setPicked(i)}
                />
                <span className="flex-1">{choice.text}</span>
                {result === "right" && <Check aria-label="Correct answer" className="size-6 text-green-ink" />}
                {result === "wrong" && <X aria-label="Your answer" className="size-6 text-coral-ink" />}
              </label>
            );
          })}
        </div>
      </div>

      <div
        className={`rounded-b-[1.35rem] border-t-2 p-5 sm:px-8 ${
          !checked ? "border-line" : correct ? "border-green-wash bg-green-wash" : "border-coral-wash bg-coral-wash"
        }`}
      >
        <div role="status">
          {checked && picked !== null && (
            <div className="feedback mb-5 flex gap-4">
              <Penny mood={correct ? "happy" : "thinking"} className="size-14 shrink-0" />
              <div>
                <p className={`text-lg font-bold ${correct ? "text-green-ink" : "text-coral-ink"}`}>
                  {correct ? "That's right" : "Not quite"}
                </p>
                <p>{question.choices[picked].why}</p>
                {!correct && (
                  <p className="mt-2">
                    <strong>Answer: {question.choices[question.answer].text}.</strong>{" "}
                    {question.choices[question.answer].why}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
        <button
          ref={button}
          type="submit"
          disabled={picked === null}
          className={`btn w-full ${checked && !correct ? "btn-retry" : "btn-primary"}`}
        >
          {checked ? "Continue" : "Check answer"}
        </button>
      </div>
    </form>
  );
}
