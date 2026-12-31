import { describe, expect, it } from "vitest";
import { quizzes } from "@/content/creative-compliance/quizzes";
import { steps } from "@/content/creative-compliance/steps";
import { gradeQuiz, isStepUnlocked, nextStepId } from "@/lib/training-progress";

const ids = ["a", "b", "c"];

describe("step gating", () => {
  it("opens the first step and keeps later steps locked until the ones before are passed", () => {
    expect(isStepUnlocked(ids, [], "a")).toBe(true);
    expect(isStepUnlocked(ids, [], "b")).toBe(false);
    expect(isStepUnlocked(ids, ["a"], "b")).toBe(true);
    expect(isStepUnlocked(ids, ["b"], "c")).toBe(false);
    expect(isStepUnlocked(ids, ["a", "b"], "c")).toBe(true);
  });

  it("points to the first step that is not passed", () => {
    expect(nextStepId(ids, ["a"])).toBe("b");
    expect(nextStepId(ids, ids)).toBeUndefined();
  });
});

describe("quiz grading", () => {
  const questions = [
    { question: "1", options: ["x", "y"], answer: 1 },
    { question: "2", options: ["x", "y"], answer: 0 },
  ];
  it("passes only when every answer is correct", () => {
    expect(gradeQuiz(questions, [1, 0])).toEqual({ passed: true, wrong: [] });
    expect(gradeQuiz(questions, [1, 1])).toEqual({ passed: false, wrong: [1] });
    expect(gradeQuiz(questions, [1, undefined]).passed).toBe(false);
  });
});

describe("creative compliance training", () => {
  it("gives every step a quiz of 2 to 3 questions with a valid answer", () => {
    for (const step of steps) {
      const quiz = quizzes[step.id] ?? [];
      expect(quiz.length, step.id).toBeGreaterThanOrEqual(2);
      expect(quiz.length, step.id).toBeLessThanOrEqual(3);
      for (const question of quiz) {
        expect(question.options[question.answer], question.question).toBeDefined();
      }
    }
    expect(Object.keys(quizzes).sort()).toEqual(steps.map((s) => s.id).sort());
  });
});
