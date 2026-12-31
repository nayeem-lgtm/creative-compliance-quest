import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ListChecks,
  RotateCcw,
  UserCheck,
} from "lucide-react";
import type { ComponentType } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { departments, programs, questionCount, type TrainingProgram } from "@/content/programs";
import { useAllTrainingProgress } from "@/hooks/use-training-progress";
import { completedCount, nextStepId } from "@/lib/training-progress";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Training & Orientation — OmniWork" },
      {
        name: "description",
        content:
          "Department training programs with step-by-step guides and a short quiz after every section.",
      },
      { property: "og:title", content: "Training & Orientation — OmniWork" },
      {
        property: "og:description",
        content:
          "Department training programs with step-by-step guides and a short quiz after every section.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Dashboard,
});

function Stat({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{label}</p>
        <span className="rounded-lg bg-muted p-2 text-muted-foreground">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}

function ProgramCard({
  program,
  completed,
  ready,
}: {
  program: TrainingProgram;
  completed: string[];
  ready: boolean;
}) {
  const ids = program.steps.map((s) => s.id);
  const done = completedCount(ids, completed);
  const next = nextStepId(ids, completed);
  const percent = Math.round((done / ids.length) * 100);
  const finished = ready && next === undefined;

  return (
    <article className="rounded-2xl border border-border bg-card p-5 sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
        {program.source}
      </p>
      <h3 className="mt-2 text-xl font-bold tracking-tight">{program.title}</h3>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        {program.summary}
      </p>

      <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
        <div className="flex gap-2">
          <dt className="text-muted-foreground">Guide steps</dt>
          <dd className="font-semibold">{ids.length}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="text-muted-foreground">Quiz questions</dt>
          <dd className="font-semibold">{questionCount(program)}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Your progress</span>
          <span className="font-semibold">
            {done} of {ids.length} steps
          </span>
        </div>
        <Progress value={percent} aria-label="Your progress" />
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {finished ? (
          <span className="flex items-center gap-2 font-semibold text-primary">
            <CheckCircle2 className="h-5 w-5" /> Training complete
          </span>
        ) : (
          <Button asChild>
            <Link
              to="/training/$program/$step"
              params={{ program: program.id, step: next ?? ids[0] ?? "" }}
            >
              {done > 0 ? "Continue training" : "Start training"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        )}
        <Button asChild variant="outline">
          <Link to="/training/$program" params={{ program: program.id }}>
            View all steps
          </Link>
        </Button>
      </div>
    </article>
  );
}

function Dashboard() {
  const { all, ready, reset } = useAllTrainingProgress();
  const totalSteps = programs.reduce((n, p) => n + p.steps.length, 0);
  const totalQuestions = programs.reduce((n, p) => n + questionCount(p), 0);
  const finishedPrograms = programs.filter(
    (p) =>
      nextStepId(
        p.steps.map((s) => s.id),
        all[p.id] ?? [],
      ) === undefined,
  ).length;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
          Training &amp; Orientation
        </h1>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline">
              <RotateCcw className="h-4 w-4" /> Reset my progress
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Reset your progress?</AlertDialogTitle>
              <AlertDialogDescription>
                Every step will be locked again on this device and you will start from the first
                step.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={reset}>Reset progress</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Programs" value={String(programs.length)} icon={GraduationCap} />
        <Stat label="Guide steps" value={String(totalSteps)} icon={BookOpen} />
        <Stat label="Quiz questions" value={String(totalQuestions)} icon={ListChecks} />
        <Stat
          label="Programs completed"
          value={`${ready ? finishedPrograms : 0}/${programs.length}`}
          icon={UserCheck}
        />
      </div>

      <Tabs defaultValue="programs" className="mt-8">
        <TabsList>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="progress">My progress</TabsTrigger>
        </TabsList>

        <TabsContent value="programs" className="mt-6 space-y-8">
          {departments.map((department) => (
            <section key={department} aria-labelledby={`dept-${department}`}>
              <div className="mb-3 flex items-center gap-3">
                <h2 id={`dept-${department}`} className="text-lg font-bold">
                  {department}
                </h2>
                <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
                  Department
                </span>
              </div>
              <div className="space-y-4">
                {programs
                  .filter((p) => p.department === department)
                  .map((program) => (
                    <ProgramCard
                      key={program.id}
                      program={program}
                      completed={all[program.id] ?? []}
                      ready={ready}
                    />
                  ))}
              </div>
            </section>
          ))}
        </TabsContent>

        <TabsContent value="progress" className="mt-6 space-y-4">
          {programs.map((program) => {
            const ids = program.steps.map((s) => s.id);
            const done = completedCount(ids, all[program.id] ?? []);
            return (
              <div key={program.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold">{program.department}</p>
                    <p className="truncate text-sm text-muted-foreground">{program.title}</p>
                  </div>
                  <p className="text-sm font-semibold">
                    {done} of {ids.length} steps passed
                  </p>
                </div>
                <Progress
                  className="mt-4"
                  value={Math.round((done / ids.length) * 100)}
                  aria-label={`${program.department} progress`}
                />
                <p className="mt-4 text-sm text-muted-foreground">
                  Progress is saved in this browser on this device only.
                </p>
              </div>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}
