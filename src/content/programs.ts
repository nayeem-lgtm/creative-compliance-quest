import { creativeCompliance, type TrainingProgram } from "./creative-compliance";

export type { TrainingProgram };

export const programs: TrainingProgram[] = [creativeCompliance];

export const departments = [...new Set(programs.map((p) => p.department))];

export function getProgram(id: string) {
  return programs.find((p) => p.id === id);
}

export function questionCount(program: TrainingProgram) {
  return program.steps.reduce((sum, step) => sum + (program.quizzes[step.id]?.length ?? 0), 0);
}
