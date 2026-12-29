import { Link } from "@tanstack/react-router";
import { ClipboardList, FileText, MessageCircleQuestion, PenLine, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { Logo } from "./Logo";
import { SourceBadge } from "./SourceBadge";
import { useScope } from "@/lib/scope-store";
import { Button } from "@/components/ui/button";

const NAV: { to: "/analyze" | "/results" | "/questions" | "/brief"; label: string; icon: LucideIcon }[] = [
  { to: "/analyze", label: "Analyse", icon: PenLine },
  { to: "/results", label: "Results", icon: ClipboardList },
  { to: "/questions", label: "Questions", icon: MessageCircleQuestion },
  { to: "/brief", label: "Brief", icon: FileText },
];

export function AppShell({
  title,
  description,
  actions,
  children,
}: {
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { session } = useScope();
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="hidden bg-sidebar text-sidebar-foreground lg:flex lg:flex-col">
        <Link to="/" className="px-6 py-6">
          <Logo onDark />
        </Link>
        <nav className="flex flex-1 flex-col gap-1 px-3" aria-label="Dashboard">
          {NAV.map(({ to, label, icon: Icon }, i) => (
            <Link
              key={to}
              to={to}
              className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-navy-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-foreground" }}
            >
              <Icon className="size-4 shrink-0" />
              <span className="flex-1">{label}</span>
              <span className="text-xs text-navy-muted/70">{i + 1}</span>
            </Link>
          ))}
        </nav>
        <p className="px-6 py-6 text-xs leading-relaxed text-navy-muted">
          Your work stays in this browser tab and is cleared when you close it.
        </p>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-20 border-b bg-card lg:hidden">
          <div className="flex items-center justify-between px-4 py-3">
            <Link to="/">
              <Logo />
            </Link>
            {session ? <SourceBadge source={session.source} /> : null}
          </div>
          <nav className="grid grid-cols-4 border-t" aria-label="Dashboard">
            {NAV.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="flex flex-col items-center gap-1 border-b-2 border-transparent py-2 text-xs font-medium text-muted-foreground"
                activeProps={{ className: "border-teal text-foreground" }}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            ))}
          </nav>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
                {session ? <SourceBadge source={session.source} className="hidden lg:inline-flex" /> : null}
              </div>
              {description ? <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">{description}</p> : null}
            </div>
            {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

export function EmptyState() {
  return (
    <div className="rounded-xl border border-dashed bg-card px-6 py-14 text-center">
      <ClipboardList className="mx-auto size-8 text-teal" />
      <h2 className="mt-4 text-lg font-semibold">Nothing to show yet</h2>
      <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted-foreground">
        Paste a client request and analyse it first. Your results, questions and brief will appear here.
      </p>
      <Button asChild variant="teal" className="mt-6">
        <Link to="/analyze">Analyse a request</Link>
      </Button>
    </div>
  );
}
