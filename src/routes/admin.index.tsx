import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Building2, GraduationCap, Image, ListChecks } from "lucide-react";
import type { ComponentType } from "react";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { departments, programs, questionCount } from "@/content/programs";
import { useAllTrainingProgress } from "@/hooks/use-training-progress";
import { completedCount } from "@/lib/training-progress";

const title = "Training admin — OmniWork";
const description =
  "Admin view of every department training program, its steps and its quiz answers.";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminDashboard,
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

function AdminDashboard() {
  const { all, ready } = useAllTrainingProgress();
  const totalSteps = programs.reduce((n, p) => n + p.steps.length, 0);
  const totalQuestions = programs.reduce((n, p) => n + questionCount(p), 0);

  return (
    <div className="mx-auto w-full max-w-6xl">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold tracking-tight sm:text-[28px]">
          Training &amp; Orientation
        </h1>
        <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
          Admin view
        </span>
      </div>
      <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
        Review every program, read any step without taking its quiz, and see the correct answer
        to each question.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat label="Departments" value={String(departments.length)} icon={Building2} />
        <Stat label="Programs" value={String(programs.length)} icon={GraduationCap} />
        <Stat label="Guide steps" value={String(totalSteps)} icon={BookOpen} />
        <Stat label="Quiz questions" value={String(totalQuestions)} icon={ListChecks} />
      </div>

      <Tabs defaultValue="programs" className="mt-8">
        <TabsList>
          <TabsTrigger value="programs">Programs</TabsTrigger>
          <TabsTrigger value="progress">Employee progress</TabsTrigger>
        </TabsList>

        <TabsContent value="programs" className="mt-6 space-y-8">
          {departments.map((department) => (
            <section key={department} aria-labelledby={`admin-dept-${department}`}>
              <div className="mb-3 flex items-center gap-3">
                <h2 id={`admin-dept-${department}`} className="text-lg font-bold">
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
                    <article
                      key={program.id}
                      className="rounded-2xl border border-border bg-card p-5 sm:p-6"
                    >
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                        {program.source}
                      </p>
                      <h3 className="mt-2 text-xl font-bold tracking-tight">{program.title}</h3>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                        {program.summary}
                      </p>
                      <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-muted-foreground" />
                          <dt className="text-muted-foreground">Guide steps</dt>
                          <dd className="font-semibold">{program.steps.length}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <ListChecks className="h-4 w-4 text-muted-foreground" />
                          <dt className="text-muted-foreground">Quiz questions</dt>
                          <dd className="font-semibold">{questionCount(program)}</dd>
                        </div>
                        <div className="flex items-center gap-2">
                          <Image className="h-4 w-4 text-muted-foreground" />
                          <dt className="text-muted-foreground">Pictures</dt>
                          <dd className="font-semibold">{Object.keys(program.figures).length}</dd>
                        </div>
                      </dl>
                      <Button asChild className="mt-6">
                        <Link to="/admin/$program" params={{ program: program.id }}>
                          Review steps and answers <ArrowRight className="h-4 w-4" />
                        </Link>
                      </Button>
                    </article>
                  ))}
              </div>
            </section>
          ))}
        </TabsContent>

        <TabsContent value="progress" className="mt-6 space-y-4">
          <p className="max-w-2xl rounded-xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground">
            Employees do not sign in yet, so each person's progress stays in their own browser.
            Only the progress made on this device can be shown here.
          </p>
          {programs.map((program) => {
            const ids = program.steps.map((s) => s.id);
            const done = ready ? completedCount(ids, all[program.id] ?? []) : 0;
            return (
              <div key={program.id} className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold">This device</p>
                    <p className="truncate text-sm text-muted-foreground">{program.title}</p>
                  </div>
                  <p className="text-sm font-semibold">
                    {done} of {ids.length} steps passed
                  </p>
                </div>
                <Progress
                  className="mt-4"
                  value={Math.round((done / ids.length) * 100)}
                  aria-label={`${program.department} progress on this device`}
                />
              </div>
            );
          })}
        </TabsContent>
      </Tabs>
    </div>
  );
}
