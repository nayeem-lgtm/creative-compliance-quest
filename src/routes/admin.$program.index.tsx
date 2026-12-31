import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { QuizAnswerKey } from "@/components/quiz-answer-key";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { getProgram, questionCount } from "@/content/programs";

export const Route = createFileRoute("/admin/$program/")({
  loader: ({ params }) => {
    const program = getProgram(params.program);
    if (!program) throw notFound();
    return { department: program.department };
  },
  head: ({ loaderData }) => {
    const title = loaderData
      ? `${loaderData.department} — training admin`
      : "Training admin — OmniWork";
    const description = "Admin view of every training step and the correct quiz answers.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  component: AdminProgramPage,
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
        <Link to="/admin">Back to admin view</Link>
      </Button>
    </div>
  );
}

function AdminProgramPage() {
  const { program: programId } = Route.useParams();
  const program = getProgram(programId);
  if (!program) return <Missing />;

  return (
    <div className="mx-auto w-full max-w-4xl">
      <Link
        to="/admin"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Admin view
      </Link>
      <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-primary">
        {program.source}
      </p>
      <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-[28px]">
        {program.department}
      </h1>
      <p className="mt-1 text-muted-foreground">{program.title}</p>
      <p className="mt-4 text-sm text-muted-foreground">
        {program.steps.length} steps · {questionCount(program)} quiz questions. Open a step to see
        its questions and correct answers.
      </p>

      <Accordion type="multiple" className="mt-6 space-y-2">
        {program.steps.map((step, index) => (
          <AccordionItem
            key={step.id}
            value={step.id}
            className="rounded-xl border border-border bg-card px-4"
          >
            <AccordionTrigger className="gap-4 text-left hover:no-underline">
              <span className="flex min-w-0 items-center gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-sm font-semibold text-muted-foreground">
                  {index + 1}
                </span>
                <span className="min-w-0 font-semibold leading-snug">{step.title}</span>
              </span>
            </AccordionTrigger>
            <AccordionContent>
              <QuizAnswerKey questions={program.quizzes[step.id] ?? []} />
              <Button asChild variant="outline" className="mt-4">
                <Link to="/admin/$program/$step" params={{ program: program.id, step: step.id }}>
                  Read this step <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
