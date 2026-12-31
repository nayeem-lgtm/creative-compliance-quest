import { Link, useRouterState } from "@tanstack/react-router";
import { GraduationCap, Menu, ShieldCheck, UserCog, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { programs } from "@/content/programs";
import { cn } from "@/lib/utils";

function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className="h-9 w-9 shrink-0" aria-hidden="true">
        <rect width="64" height="64" rx="16" className="fill-accent" />
        <path
          d="M14 22l9 22 9-17 9 17 9-22"
          fill="none"
          className="stroke-primary"
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[15px] font-bold tracking-tight text-foreground">OmniWork</span>
    </span>
  );
}

const navItem =
  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-sidebar-foreground transition hover:bg-sidebar-accent hover:text-sidebar-accent-foreground";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  const admin = pathname === "/admin" || pathname.startsWith("/admin/");
  const home = admin ? "/admin" : "/";
  const current = programs.find((p) =>
    pathname.startsWith(admin ? `/admin/${p.id}` : `/training/${p.id}`),
  );
  const viewTab = (active: boolean) =>
    cn(
      "flex-1 rounded-md px-2 py-1.5 text-center text-xs font-semibold transition",
      active
        ? "bg-primary text-primary-foreground"
        : "text-muted-foreground hover:text-foreground",
    );

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/" aria-label="OmniWork home">
            <Logo />
          </Link>
          <button
            type="button"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-sidebar-accent lg:hidden"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav
          aria-label="View"
          className="mx-3 mb-2 flex gap-1 rounded-lg border border-sidebar-border p-1"
        >
          <Link to="/" className={viewTab(!admin)} aria-current={admin ? undefined : "true"}>
            Employee view
          </Link>
          <Link to="/admin" className={viewTab(admin)} aria-current={admin ? "true" : undefined}>
            Admin view
          </Link>
        </nav>
        <nav aria-label="Main" className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          <Link
            to={home}
            className={cn(
              navItem,
              pathname === home && "bg-sidebar-accent text-sidebar-accent-foreground",
            )}
          >
            {admin ? (
              <UserCog className="h-[18px] w-[18px]" />
            ) : (
              <GraduationCap className="h-[18px] w-[18px]" />
            )}
            {admin ? "Training admin" : "My training"}
          </Link>
          <p className="px-3 pb-1 pt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Departments
          </p>
          {programs.map((program) => (
            <Link
              key={program.id}
              to={admin ? "/admin/$program" : "/training/$program"}
              params={{ program: program.id }}
              className={cn(
                navItem,
                current?.id === program.id && "bg-sidebar-accent text-sidebar-accent-foreground",
              )}
            >
              <ShieldCheck className="h-[18px] w-[18px]" />
              {program.department}
            </Link>
          ))}
        </nav>
        <p className="border-t border-sidebar-border px-5 py-4 text-xs leading-relaxed text-muted-foreground">
          {admin
            ? "Admin view: every step is open and quiz answers are shown."
            : "Progress is saved in this browser on this device."}
        </p>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/90 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            className="rounded-md p-2 text-muted-foreground hover:bg-accent lg:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
            <span className="text-muted-foreground">ERP</span>
            <span className="text-muted-foreground">›</span>
            {current ? (
              <>
                <Link
                  to={home}
                  className="hidden text-muted-foreground hover:text-foreground sm:inline"
                >
                  Training &amp; Orientation
                </Link>
                <span className="hidden text-muted-foreground sm:inline">›</span>
                <span className="truncate font-semibold">{current.department}</span>
              </>
            ) : (
              <span className="truncate font-semibold">Training &amp; Orientation</span>
            )}
          </nav>
        </header>
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 sm:py-8">{children}</main>
      </div>
    </div>
  );
}
