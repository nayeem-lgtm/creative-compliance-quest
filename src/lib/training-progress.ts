export type TrainingStep = { id: string; file: string; title: string };

export type QuizQuestion = {
  question: string;
  options: string[];
  /** Index of the correct option. */
  answer: number;
};

/** A quiz passes only when every question has the correct option selected. */
export function gradeQuiz(questions: QuizQuestion[], answers: (number | undefined)[]) {
  const wrong = questions.flatMap((q, i) => (answers[i] === q.answer ? [] : [i]));
  return { passed: wrong.length === 0, wrong };
}

/** A step opens only once every step before it has been passed. */
export function isStepUnlocked(stepIds: string[], completed: string[], stepId: string) {
  const index = stepIds.indexOf(stepId);
  if (index < 0) return false;
  return stepIds.slice(0, index).every((id) => completed.includes(id));
}

/** The first step that has not been passed yet, or undefined when all are done. */
export function nextStepId(stepIds: string[], completed: string[]) {
  return stepIds.find((id) => !completed.includes(id));
}

export function completedCount(stepIds: string[], completed: string[]) {
  return stepIds.filter((id) => completed.includes(id)).length;
}
