import type { QuizQuestion, TrainingStep } from "@/lib/training-progress";
import { quizzes } from "./quizzes";
import { steps } from "./steps";

const stepFiles = import.meta.glob<string>("./steps/*.md", { query: "?raw", import: "default" });
const figurePointers = import.meta.glob<{ url: string }>("../../assets/sop/*.asset.json", {
  eager: true,
  import: "default",
});

/** Picture name used in the step text (for example "sop-fig-p10-1") to its address. */
const figures: Record<string, string> = {};
for (const [path, pointer] of Object.entries(figurePointers)) {
  const name = path
    .split("/")
    .pop()
    ?.replace(/\.(png|jpg)\.asset\.json$/, "");
  if (name) figures[name] = pointer.url;
}

export type TrainingProgram = {
  id: string;
  department: string;
  title: string;
  summary: string;
  source: string;
  steps: TrainingStep[];
  quizzes: Record<string, QuizQuestion[]>;
  figures: Record<string, string>;
  loadStep: (step: TrainingStep) => Promise<string>;
};

export const creativeCompliance: TrainingProgram = {
  id: "creative-compliance",
  department: "Creative Compliance",
  title: "Standard Operating Procedure & Employee Training Manual",
  summary:
    "Operational procedures, review standards, evidence requirements and practical examples for employee onboarding and daily review.",
  source: "RAY ADVERTISING / CREATIVE COMPLIANCE",
  steps,
  quizzes,
  figures,
  loadStep: async (step) => {
    const load = stepFiles[`./steps/${step.file}.md`];
    if (!load) throw new Error(`Missing training text for step ${step.id}`);
    return load();
  },
};
