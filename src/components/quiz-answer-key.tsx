import { Check } from "lucide-react";

import type { QuizQuestion } from "@/lib/training-progress";
import { cn } from "@/lib/utils";

/** Admin-only list of a step's quiz questions with the correct option marked. */
export function QuizAnswerKey({ questions }: { questions: QuizQuestion[] }) {
  return (
    <ol className="space-y-4">
      {questions.map((q, i) => (
        <li key={q.question} className="rounded-xl border border-border bg-background p-4">
          <p className="text-sm font-semibold leading-snug">
            {i + 1}. {q.question}
          </p>
          <ul className="mt-3 space-y-1.5">
            {q.options.map((option, o) => {
              const correct = o === q.answer;
              return (
                <li
                  key={option}
                  className={cn(
                    "flex items-start gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground",
                    correct && "bg-accent font-medium text-foreground",
                  )}
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center">
                    {correct && <Check className="h-4 w-4 text-primary" aria-hidden="true" />}
                  </span>
                  <span className="min-w-0">
                    {option}
                    {correct && <span className="sr-only"> (correct answer)</span>}
                  </span>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ol>
  );
}
