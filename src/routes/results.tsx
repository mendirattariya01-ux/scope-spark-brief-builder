import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, CircleDashed, CircleHelp, type LucideIcon } from "lucide-react";
import { AppShell, EmptyState } from "@/components/AppShell";
import { DemoNotice } from "@/components/SourceBadge";
import { Button } from "@/components/ui/button";
import type { Requirement } from "@/lib/scope-types";
import { useScope } from "@/lib/scope-store";

const TITLE = "Requirement results — ScopeCraft";
const DESCRIPTION = "Confirmed, unclear and missing requirements extracted from the client request.";

export const Route = createFileRoute("/results")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResultsPage,
});

function ResultsPage() {
  const { session, ready } = useScope();
  if (!ready) return <AppShell title="Results">{null}</AppShell>;
  if (!session)
    return (
      <AppShell title="Results">
        <EmptyState />
      </AppShell>
    );
  const a = session.analysis;
  return (
    <AppShell
      title="Results"
      description={a.summary}
      actions={
        <>
          <Button asChild variant="outline">
            <Link to="/analyze">New analysis</Link>
          </Button>
          <Button asChild variant="teal">
            <Link to="/questions">
              Client questions <ArrowRight />
            </Link>
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {session.source === "demo" ? <DemoNotice /> : null}
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Confirmed" value={a.confirmed.length} tone="text-confirmed" />
          <Stat label="Unclear" value={a.unclear.length} tone="text-unclear" />
          <Stat label="Missing" value={a.missing.length} tone="text-missing" />
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          <Column
            testId="col-confirmed"
            icon={CheckCircle2}
            name="Confirmed"
            hint="Explicitly mentioned by the client"
            items={a.confirmed}
            tone="bg-confirmed-soft text-confirmed"
            bar="bg-confirmed"
          />
          <Column
            testId="col-unclear"
            icon={CircleHelp}
            name="Unclear"
            hint="Vague — needs clarification"
            items={a.unclear}
            tone="bg-unclear-soft text-unclear"
            bar="bg-unclear"
          />
          <Column
            testId="col-missing"
            icon={CircleDashed}
            name="Missing"
            hint="Not provided by the client"
            items={a.missing}
            tone="bg-missing-soft text-missing"
            bar="bg-missing"
          />
        </div>
        <details className="rounded-xl border bg-card p-5">
          <summary className="cursor-pointer text-sm font-semibold">Original client request</summary>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">{session.requestText}</p>
        </details>
      </div>
    </AppShell>
  );
}

function Stat({ label, value, tone }: { label: string; value: number; tone: string }) {
  return (
    <div className="rounded-xl border bg-card px-4 py-3 shadow-card sm:px-5 sm:py-4">
      <p className={`font-display text-2xl font-bold sm:text-3xl ${tone}`}>{value}</p>
      <p className="text-xs font-medium text-muted-foreground sm:text-sm">{label}</p>
    </div>
  );
}

function Column({
  testId,
  icon: Icon,
  name,
  hint,
  items,
  tone,
  bar,
}: {
  testId: string;
  icon: LucideIcon;
  name: string;
  hint: string;
  items: Requirement[];
  tone: string;
  bar: string;
}) {
  return (
    <section data-testid={testId} className="overflow-hidden rounded-xl border bg-card shadow-card">
      <div className={`h-1 ${bar}`} />
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${tone}`}>
            <Icon className="size-4" />
            {name}
          </span>
          <span className="text-sm font-medium text-muted-foreground">{items.length}</span>
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{hint}</p>
        {items.length === 0 ? (
          <p className="mt-4 text-sm text-muted-foreground">Nothing in this group.</p>
        ) : (
          <ul className="mt-4 divide-y">
            {items.map((item, i) => (
              <li key={`${item.title}-${i}`} className="py-3 first:pt-0 last:pb-0">
                <h3 className="font-sans text-sm font-semibold tracking-normal">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
