import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, FlaskConical, Lock, PartyPopper } from "lucide-react";

import { SopContent } from "@/components/sop-content";
import { StepQuiz } from "@/components/step-quiz";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getProgram } from "@/content/programs";
import { useTrainingProgress } from "@/hooks/use-training-progress";
import { isPreviewHost } from "@/lib/preview-host";
import { completedCount, isStepUnlocked, nextStepId } from "@/lib/training-progress";

export const Route = createFileRoute("/training/$program/$step")({
  loader: async ({ params }) => {
    const program = getProgram(params.program);
    const step = program?.steps.find((s) => s.id === params.step);
    if (!program || !step) throw notFound();
    return {
      markdown: await program.loadStep(step),
      title: step.title,
      department: program.department,
    };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.title} — ${loaderData.department} training`
      : "Training — OmniWork";
    const description = loaderData
      ? `${loaderData.department} training step: ${loaderData.title}. Read the section, then pass the quiz to continue.`
      : "Training step";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: StepPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Step not found</h1>
      <Button asChild className="mt-4">
        <Link to="/">Back to Training &amp; Orientation</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <p className="mx-auto max-w-3xl text-muted-foreground">
      This step didn't load. Please refresh and try again.
    </p>
  ),
});

function StepPage() {
  const { program: programId, step: stepId } = Route.useParams();
  const { markdown } = Route.useLoaderData();
  const program = getProgram(programId);
  const { completed, ready, completeStep } = useTrainingProgress(programId);
  if (!program) return null;

  const ids = program.steps.map((s) => s.id);
  const index = ids.indexOf(stepId);
  const step = program.steps[index];
  if (!step) return null;

  const prev = program.steps[index - 1];
  const next = program.steps[index + 1];
  const passed = completed.includes(step.id);
  const locked = ready && !isStepUnlocked(ids, completed, step.id);
  const resumeAt = nextStepId(ids, completed);
  const questions = program.quizzes[step.id] ?? [];
  const done = completedCount(ids, completed);
  // Testing shortcut: shown in the editor preview only, never on the published site.
  const canSkip = ready && !passed && isPreviewHost(window.location.hostname);

  return (
    <div className="mx-auto w-full max-w-4xl">
      <Link
        to="/training/$program"
        params={{ program: program.id }}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All steps
      </Link>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">
            {program.source} · Internal training
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
            Step {index + 1} of {ids.length}: {step.title}
          </h1>
        </div>
        <p className="text-sm text-muted-foreground">
          {done} of {ids.length} passed
        </p>
      </div>
      <Progress
        className="mt-4"
        value={Math.round((done / ids.length) * 100)}
        aria-label="Your progress"
      />

      {locked ? (
        <div className="mt-8 rounded-2xl border border-border bg-card p-8 text-center">
          <Lock className="mx-auto h-8 w-8 text-muted-foreground" />
          <h2 className="mt-4 text-lg font-bold">This step is locked</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
            Pass the quiz for each earlier step first. It opens as soon as the steps before it are
            complete.
          </p>
          {resumeAt && (
            <Button asChild className="mt-5">
              <Link to="/training/$program/$step" params={{ program: program.id, step: resumeAt }}>
                Go to your current step <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <>
          <article className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-8">
            <SopContent markdown={markdown} figures={program.figures} />
          </article>

          <div className="mt-6">
            <StepQuiz
              key={step.id}
              stepId={step.id}
              questions={questions}
              passed={passed}
              onPass={() => completeStep(step.id)}
            />
          </div>

          {canSkip && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-border px-5 py-4">
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <FlaskConical className="h-4 w-4 shrink-0" />
                Testing only — this shortcut is not shown on the published site.
              </p>
              <Button variant="outline" onClick={() => completeStep(step.id)}>
                Skip quiz
              </Button>
            </div>
          )}

          {passed && !next && (
            <div className="mt-6 rounded-2xl border border-primary/40 bg-accent p-6 text-center">
              <PartyPopper className="mx-auto h-8 w-8 text-primary" />
              <h2 className="mt-3 text-lg font-bold">
                You have completed the {program.department} training
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Every step is passed. You can reread any step at any time.
              </p>
            </div>
          )}

          <nav
            aria-label="Step navigation"
            className="mt-6 flex flex-wrap items-center justify-between gap-3"
          >
            {prev ? (
              <Button asChild variant="outline">
                <Link to="/training/$program/$step" params={{ program: program.id, step: prev.id }}>
                  <ArrowLeft className="h-4 w-4" /> Previous step
                </Link>
              </Button>
            ) : (
              <span />
            )}
            {next &&
              (passed ? (
                <Button asChild>
                  <Link
                    to="/training/$program/$step"
                    params={{ program: program.id, step: next.id }}
                  >
                    Next step <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : (
                <Button disabled title="Answer every question correctly to continue">
                  <Lock className="h-4 w-4" /> Next step
                </Button>
              ))}
          </nav>
        </>
      )}
    </div>
  );
}
