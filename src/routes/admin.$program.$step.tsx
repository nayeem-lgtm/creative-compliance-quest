import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { QuizAnswerKey } from "@/components/quiz-answer-key";
import { SopContent } from "@/components/sop-content";
import { Button } from "@/components/ui/button";
import { getProgram } from "@/content/programs";

export const Route = createFileRoute("/admin/$program/$step")({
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
      ? `${loaderData.title} — ${loaderData.department} training admin`
      : "Training admin — OmniWork";
    const description = loaderData
      ? `Admin preview of the ${loaderData.department} training step: ${loaderData.title}.`
      : "Training step admin preview";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: AdminStepPage,
  notFoundComponent: () => (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Step not found</h1>
      <Button asChild className="mt-4">
        <Link to="/admin">Back to admin view</Link>
      </Button>
    </div>
  ),
  errorComponent: () => (
    <p className="mx-auto max-w-3xl text-muted-foreground">
      This step didn't load. Please refresh and try again.
    </p>
  ),
});

function AdminStepPage() {
  const { program: programId, step: stepId } = Route.useParams();
  const { markdown } = Route.useLoaderData();
  const program = getProgram(programId);
  if (!program) return null;

  const index = program.steps.findIndex((s) => s.id === stepId);
  const step = program.steps[index];
  if (!step) return null;
  const prev = program.steps[index - 1];
  const next = program.steps[index + 1];

  return (
    <div className="mx-auto w-full max-w-4xl">
      <Link
        to="/admin/$program"
        params={{ program: program.id }}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> All steps
      </Link>

      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
        {program.source} · Admin preview
      </p>
      <h1 className="mt-1 text-lg font-bold tracking-tight sm:text-xl">
        Step {index + 1} of {program.steps.length}: {step.title}
      </h1>

      <article className="mt-6" aria-label="Training manual">
        <SopContent markdown={markdown} figures={program.figures} />
      </article>

      <section
        aria-labelledby="answer-key"
        className="mt-6 rounded-2xl border border-border bg-card p-5 sm:p-6"
      >
        <h2 id="answer-key" className="text-base font-bold">
          Quiz answer key
        </h2>
        <p className="mb-4 mt-1 text-sm text-muted-foreground">
          Employees must answer both questions correctly to open the next step.
        </p>
        <QuizAnswerKey questions={program.quizzes[step.id] ?? []} />
      </section>

      <nav
        aria-label="Step navigation"
        className="mt-6 flex flex-wrap items-center justify-between gap-3"
      >
        {prev ? (
          <Button asChild variant="outline">
            <Link to="/admin/$program/$step" params={{ program: program.id, step: prev.id }}>
              <ArrowLeft className="h-4 w-4" /> Previous step
            </Link>
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button asChild>
            <Link to="/admin/$program/$step" params={{ program: program.id, step: next.id }}>
              Next step <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
      </nav>
    </div>
  );
}
