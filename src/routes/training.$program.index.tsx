import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight, Check, Lock, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getProgram, questionCount } from "@/content/programs";
import { useTrainingProgress } from "@/hooks/use-training-progress";
import { completedCount, isStepUnlocked, nextStepId } from "@/lib/training-progress";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/training/$program/")({
  loader: ({ params }) => {
    const program = getProgram(params.program);
    if (!program) throw notFound();
    return { department: program.department };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.department} training — OmniWork`
      : "Training — OmniWork";
    const description = "All training steps for this department, each followed by a short quiz.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: ProgramPage,
  notFoundComponent: () => <Missing />,
  errorComponent: () => (
    <p className="mx-auto max-w-3xl text-muted-foreground">
      This page didn't load. Please refresh and try again.
    </p>
  ),
});

function Missing() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Training not found</h1>
      <Button asChild className="mt-4">
        <Link to="/">Back to Training &amp; Orientation</Link>
      </Button>
    </div>
  );
}

function ProgramPage() {
  const { program: programId } = Route.useParams();
  const program = getProgram(programId);
  const { completed, ready } = useTrainingProgress(programId);
  if (!program) return <Missing />;

  const ids = program.steps.map((s) => s.id);
  const done = completedCount(ids, completed);
  const next = nextStepId(ids, completed);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {program.source}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]">
        {program.department}
      </h1>
      <p className="mt-1 text-muted-foreground">{program.title}</p>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            {ids.length} steps · {questionCount(program)} quiz questions
          </p>
          <p className="text-sm font-semibold">
            {done} of {ids.length} steps passed
          </p>
        </div>
        <Progress
          className="mt-3"
          value={Math.round((done / ids.length) * 100)}
          aria-label="Your progress"
        />
        <div className="mt-5">
          {ready && next === undefined ? (
            <p className="flex items-center gap-2 font-semibold text-primary">
              <Check className="h-5 w-5" /> Training complete. You can reread any step below.
            </p>
          ) : (
            <Button asChild>
              <Link
                to="/training/$program/$step"
                params={{ program: program.id, step: next ?? ids[0] ?? "" }}
              >
                {done > 0 ? "Continue training" : "Start training"}{" "}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      </div>

      <ol className="mt-6 space-y-2">
        {program.steps.map((step, index) => {
          const passed = completed.includes(step.id);
          const unlocked = isStepUnlocked(ids, completed, step.id);
          const row = (
            <>
              <span
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold text-muted-foreground",
                  passed && "border-primary/60 bg-accent text-primary",
                  !passed && unlocked && "border-primary text-primary",
                )}
              >
                {passed ? <Check className="h-4 w-4" /> : index + 1}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={cn(
                    "block font-semibold leading-snug",
                    !unlocked && "text-muted-foreground",
                  )}
                >
                  {step.title}
                </span>
                <span className="block text-xs text-muted-foreground">
                  {program.quizzes[step.id]?.length ?? 0} quiz questions
                </span>
              </span>
              <span className="shrink-0 text-muted-foreground">
                {passed ? (
                  <span className="text-xs font-semibold text-primary">Passed</span>
                ) : unlocked ? (
                  <PlayCircle className="h-5 w-5 text-primary" />
                ) : (
                  <Lock className="h-4 w-4" aria-label="Locked" />
                )}
              </span>
            </>
          );
          const base = "flex items-center gap-4 rounded-xl border border-border bg-card px-4 py-3";
          return (
            <li key={step.id}>
              {unlocked ? (
                <Link
                  to="/training/$program/$step"
                  params={{ program: program.id, step: step.id }}
                  className={cn(base, "transition hover:border-primary/60")}
                >
                  {row}
                </Link>
              ) : (
                <div className={cn(base, "opacity-70")} aria-disabled="true">
                  {row}
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
