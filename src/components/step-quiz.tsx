import { CheckCircle2, CircleAlert } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { gradeQuiz, type QuizQuestion } from "@/lib/training-progress";
import { cn } from "@/lib/utils";

type Props = {
  stepId: string;
  questions: QuizQuestion[];
  passed: boolean;
  onPass: () => void;
};

/** The questions at the end of a step. The next step opens only when every answer is correct. */
export function StepQuiz({ stepId, questions, passed, onPass }: Props) {
  const [answers, setAnswers] = useState<(number | undefined)[]>([]);
  const [wrong, setWrong] = useState<number[] | null>(null);

  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  const check = () => {
    const result = gradeQuiz(questions, answers);
    setWrong(result.wrong);
    if (result.passed) onPass();
  };

  return (
    <section
      aria-labelledby="quiz-heading"
      className="rounded-2xl border border-border bg-card p-5 sm:p-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="quiz-heading" className="text-lg font-bold">
          Quick check
        </h2>
        <span className="text-sm text-muted-foreground">
          {questions.length} questions · answer all correctly to continue
        </span>
      </div>

      <div className="mt-6 space-y-7">
        {questions.map((question, qi) => {
          const selected = passed ? question.answer : answers[qi];
          const isWrong = !passed && wrong?.includes(qi) === true;
          return (
            <fieldset key={question.question} data-testid={`question-${qi + 1}`}>
              <legend className="text-sm font-semibold leading-relaxed">
                <span className="mr-2 text-primary">{qi + 1}.</span>
                {question.question}
              </legend>
              <RadioGroup
                className="mt-3 gap-2"
                value={selected === undefined ? "" : String(selected)}
                disabled={passed}
                onValueChange={(value) => {
                  setAnswers((prev) => {
                    const next = [...prev];
                    next[qi] = Number(value);
                    return next;
                  });
                  setWrong((prev) => (prev ? prev.filter((i) => i !== qi) : prev));
                }}
              >
                {question.options.map((option, oi) => {
                  const id = `${stepId}-q${qi}-o${oi}`;
                  const isSelected = selected === oi;
                  return (
                    <Label
                      key={option}
                      htmlFor={id}
                      className={cn(
                        "flex cursor-pointer items-start gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm font-normal leading-relaxed transition hover:border-primary/50",
                        isSelected && "border-primary/70 bg-accent",
                        isSelected && isWrong && "border-destructive/70 bg-destructive/10",
                        passed && "cursor-default hover:border-border",
                        passed && isSelected && "hover:border-primary/70",
                      )}
                    >
                      <RadioGroupItem id={id} value={String(oi)} className="mt-1 shrink-0" />
                      <span className="min-w-0">{option}</span>
                    </Label>
                  );
                })}
              </RadioGroup>
              {isWrong && (
                <p role="alert" className="mt-2 flex items-center gap-2 text-sm text-destructive">
                  <CircleAlert className="h-4 w-4 shrink-0" />
                  Not quite — read the section again and pick another answer.
                </p>
              )}
            </fieldset>
          );
        })}
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        {passed ? (
          <p role="status" className="flex items-center gap-2 font-semibold text-primary">
            <CheckCircle2 className="h-5 w-5" />
            All answers correct. This step is complete.
          </p>
        ) : (
          <>
            <Button onClick={check} disabled={!allAnswered}>
              Check answers
            </Button>
            {wrong && wrong.length > 0 && (
              <p role="status" className="text-sm text-muted-foreground">
                {questions.length - wrong.length} of {questions.length} correct. Fix the marked
                answers to continue.
              </p>
            )}
          </>
        )}
      </div>
    </section>
  );
}
